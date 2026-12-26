import { assert, assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import type { Json, OwnedResource } from "@shared/core";
import {
    liveSkip,
    loadFixture,
    loadResource,
    runEndpoint,
    testBundle,
    testResourceUnit,
    testSealedUnit,
} from "@shared/testing";

/** Chains are SYNTHETIC, from the 2026-07-01 OpenAPI (api.photon.codes/
 *  openapi.json), read 2026-12-25. */
const fixtures = fromFileUrl(new URL("./fixtures/", import.meta.url));
const fixture = (name: string) => loadFixture(`${fixtures}${name}.json`);
const out = (value: Json) => value as Record<string, Json>;

const project = (n: number): OwnedResource => ({
    resource: "photon/project",
    externalId: `pho_prj_${String(n).padStart(26, "0")}`,
    data: {},
});
const MINE = project(1);

Deno.test("photon: every endpoint reaches a project only through the ownership window", async () => {
    const bundle = await testBundle();
    const docs = Object.entries(bundle.endpoints)
        .filter(([id]) => id.startsWith("photon#"));
    assertEquals(docs.length, 37);
    const shared = bundle.endpoints["photon#messages/list"].lifecycle?.start
        ?.$fn.key;
    assert(shared !== undefined);
    const setup = ["photon#project/provision", "photon#project/release"];
    for (const [id, doc] of docs) {
        assert(!JSON.stringify(doc.input).includes('"projectId"'), id);
        if (setup.includes(id)) continue;
        assertEquals(doc.lifecycle?.start?.$fn.key, shared, id);
        assertEquals(doc.resources?.reads, [{ id: "photon/project" }], id);
        assert(doc.request.url.includes("/v1/projects/-/"), id);
    }
});

Deno.test("photon project/provision: creates the workspace's project once", async () => {
    const unit = await testSealedUnit("photon#project/provision");
    const first = await runEndpoint({
        unit,
        input: {},
        mode: "replay",
        fixture: await fixture("synthetic-provision"),
        resources: [],
    });
    assertEquals(first.output, {
        project: MINE.externalId,
        alreadySetUp: false,
    });
    assertEquals(
        first.resources?.provisions?.map((seed) => seed.externalId),
        [MINE.externalId],
    );
    const again = await runEndpoint({
        unit,
        input: {},
        mode: "replay",
        resources: [MINE],
    });
    assertEquals(out(again.output).alreadySetUp, true);
    assertEquals(again.resources?.provisions ?? [], []);
});

Deno.test("photon: a workspace without a project never reaches Photon", async () => {
    for (const id of ["messages/list", "assignments/list", "users/list"]) {
        const result = await runEndpoint({
            unit: await testSealedUnit(`photon#${id}`),
            input: {},
            mode: "replay",
            resources: [],
        });
        assertEquals(result.httpStatus, 409, id);
        assertEquals(out(result.output).code, "PROJECT_NOT_SET_UP");
    }
});

Deno.test("photon messages/list: reads the caller's project; a racing second one is ignored", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("photon#messages/list"),
        input: { queryParams: { direction: "received", pageSize: 2 } },
        mode: "replay",
        fixture: await fixture("synthetic-messages"),
        resources: [project(2), MINE],
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage.credits, {});
    const items = out(result.output).items as Array<Record<string, Json>>;
    assertEquals(items.length, 1);
    assertEquals("projectId" in items[0], false);
});

Deno.test("photon: a caller cannot name a project to read", async () => {
    const unit = await testSealedUnit("photon#messages/list");
    await assertRejects(
        () =>
            runEndpoint({
                unit,
                input: {
                    queryParams: { projectId: project(9).externalId } as never,
                },
                mode: "replay",
                resources: [MINE],
            }),
        Error,
        "INVALID_INPUT",
    );
});

Deno.test("photon project/release: another workspace's project is a 404, upstream untouched", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("photon#project/release"),
        input: { pathParams: { project: project(9).externalId } },
        mode: "replay",
        resources: [MINE],
    });
    assertEquals(result.httpStatus, 404);
});

Deno.test("photon messages/get: another workspace's message is unknown in this project", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("photon#messages/get"),
        input: { pathParams: { messageId: "pho_msg_other" } },
        mode: "replay",
        fixture: await fixture("synthetic-not-found"),
        resources: [MINE],
    });
    assertEquals(result.httpStatus, 404);
    assertEquals(out(result.output).message, "Message Not Found");
});

Deno.test("photon spaces/typing: sends typing content", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("photon#spaces/typing"),
        input: {
            body: { spaceId: "pho_spc_1", senderId: "pho_usr_2", active: true },
        },
        mode: "replay",
        fixture: await fixture("synthetic-typing"),
        resources: [MINE],
    });
    assertEquals(result.httpStatus, 201);
});

Deno.test("photon project resource: verify, idempotent release", async () => {
    const resource = await loadResource({
        unit: await testResourceUnit("photon/project"),
        mode: "replay",
        fixture: await fixture("synthetic-resource-ops"),
    });
    assertEquals(await resource.verify(MINE), { active: true });
    assertEquals(await resource.release(MINE), { released: true });
});

Deno.test({
    name: "photon project live (gated on PHOTON_API_KEY)",
    ignore: liveSkip("photon"),
    fn: async () => {
        const created = await runEndpoint({
            unit: await testSealedUnit("photon#project/provision"),
            input: {},
            mode: "live",
            resources: [],
        });
        assertEquals(created.isProviderError, false);
        const seed = created.resources!.provisions![0];
        const owned = [{ ...MINE, externalId: seed.externalId }];
        const setup = await runEndpoint({
            unit: await testSealedUnit("photon#platforms/imessage"),
            input: {},
            mode: "live",
            resources: owned,
        });
        const released = await runEndpoint({
            unit: await testSealedUnit("photon#project/release"),
            input: { pathParams: { project: seed.externalId } },
            mode: "live",
            resources: owned,
        });
        assertEquals(setup.isProviderError, false);
        assertEquals(released.isProviderError, false);
    },
});

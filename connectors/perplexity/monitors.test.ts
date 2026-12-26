import {
    assert,
    assertAlmostEquals,
    assertEquals,
    assertRejects,
} from "@std/assert";
import { fromFileUrl } from "@std/path";
import type { Json, OwnedResource } from "@shared/core";
import {
    loadFixture,
    loadResource,
    runEndpoint,
    testBundle,
    testResourceUnit,
    testSealedUnit,
} from "@shared/testing";

/**
 * The perplexity/monitor suite. Chains are SYNTHETIC, built from the
 * documented Monitor API shapes (docs.perplexity.ai/openapi.json, read
 * 2026-12-25).
 */

const fixture = (name: string) =>
    loadFixture(
        fromFileUrl(new URL(`./fixtures/${name}.json`, import.meta.url)),
    );
const MONITOR: OwnedResource = {
    resource: "perplexity/monitor",
    externalId: "mon_1",
    data: { name: "AI news", target_type: "search" },
};
const M = "perplexity#v1/monitors";
const CREATE = {
    name: "AI news",
    targets: [{ type: "search", query: "AI news" }],
    schedule: { type: "interval", interval: "1d" },
};

Deno.test("perplexity monitors: every endpoint is free and bound to the resource", async () => {
    const bundle = await testBundle();
    const docs = Object.values(bundle.endpoints).filter((d) =>
        d.id.startsWith(M)
    );
    assertEquals(
        docs.map((d) => d.id).sort(),
        [
            M,
            `${M}/list`,
            `${M}/{monitor_id}`,
            `${M}/{monitor_id}/pause`,
            `${M}/{monitor_id}/release`,
            `${M}/{monitor_id}/resume`,
            `${M}/{monitor_id}/run`,
            `${M}/{monitor_id}/runs`,
            `${M}/{monitor_id}/runs/{run_id}`,
            `${M}/{monitor_id}/update`,
            `${M}/{monitor_id}/webhook/test`,
        ].sort(),
    );
    for (const doc of docs) {
        assertEquals(doc.usage.model?.kind, "FREE", doc.id);
        assert(doc.resources !== undefined, doc.id);
    }
});

Deno.test("perplexity monitors: create provisions the monitor", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit(M),
        input: { body: CREATE },
        mode: "replay",
        fixture: await fixture("synthetic-monitor-create"),
        resources: [],
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage.credits, {});
    const seed = result.resources?.provisions?.[0];
    assertEquals(seed?.externalId, "mon_1");
    assertEquals(seed?.data, { name: "AI news", target_type: "search" });
});

Deno.test("perplexity monitors: agent and mixed targets are refused before the wire", async () => {
    const unit = await testSealedUnit(M);
    const page = { type: "page", url: "https://example.com/pricing" };
    for (
        const targets of [
            [{ type: "agent", input: "watch the market" }],
            [CREATE.targets[0], page],
            [CREATE.targets[0], CREATE.targets[0]],
            [],
        ]
    ) {
        await assertRejects(
            () =>
                runEndpoint({
                    unit,
                    input: { body: { ...CREATE, targets } },
                    mode: "replay",
                    resources: [],
                }),
            Error,
            "INVALID_INPUT",
        );
    }
});

Deno.test("perplexity monitors: list is served from the ownership window, foreign ids are a 404", async () => {
    const list = await runEndpoint({
        unit: await testSealedUnit(`${M}/list`),
        input: {},
        mode: "replay",
        resources: [MONITOR],
    });
    assertEquals(list.output, {
        count: 1,
        monitors: [{
            monitor_id: "mon_1",
            name: "AI news",
            target_type: "search",
        }],
    });
    const bundle = await testBundle();
    for (const id of Object.keys(bundle.endpoints)) {
        if (!id.startsWith(`${M}/{monitor_id}`)) continue;
        const foreign = await runEndpoint({
            unit: await testSealedUnit(id),
            input: {
                pathParams: {
                    monitor_id: "mon_other",
                    ...(id.includes("{run_id}") ? { run_id: "run_1" } : {}),
                },
                ...(id.endsWith("/update") ? { body: { name: "x" } } : {}),
            },
            mode: "replay",
            resources: [MONITOR],
        });
        assertEquals(foreign.httpStatus, 404, id);
    }
});

Deno.test("perplexity monitors: release pauses upstream and hands the monitor back", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit(`${M}/{monitor_id}/release`),
        input: { pathParams: { monitor_id: "mon_1" } },
        mode: "replay",
        fixture: await fixture("synthetic-monitor-pause"),
        resources: [MONITOR],
    });
    assertEquals(result.output as Json, {
        monitor_id: "mon_1",
        status: "released",
    });
    assertEquals(result.resources?.releases, [{
        resource: "perplexity/monitor",
        externalId: "mon_1",
    }]);
});

Deno.test("perplexity/monitor: verify, refresh, and a release that waits out the running check", async () => {
    const resource = await loadResource({
        unit: await testResourceUnit("perplexity/monitor"),
        mode: "replay",
        fixture: await fixture("synthetic-monitor-ops"),
    });
    assertEquals(await resource.verify(MONITOR), { active: true });
    assertEquals(await resource.refresh(MONITOR), {
        active: true,
        patch: { name: "AI launches", target_type: "search" },
    });
    await assertRejects(() => resource.release(MONITOR));
    assertEquals(await resource.release(MONITOR), { released: true });
});

Deno.test("perplexity/monitor: the meter bills each run in the period it finished in", async () => {
    const resource = await loadResource({
        unit: await testResourceUnit("perplexity/monitor"),
        mode: "replay",
        fixture: await fixture("synthetic-monitor-runs"),
    });
    const reading = await resource.reconcileUsage("checks", MONITOR, {
        startIso: "2026-12-01T10:00:00Z",
        endIso: "2026-12-02T10:00:00Z",
    });
    // run_4 ($0.001) + run_2 ($0.003)
    assertAlmostEquals(reading.consumes.amount, 0.004, 1e-12);
});

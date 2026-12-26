import {
    assert,
    assertAlmostEquals,
    assertEquals,
    assertRejects,
} from "@std/assert";
import { fromFileUrl } from "@std/path";
import { directTransport, Engine } from "@agent-flow/connector-engine";
import type { Json, OwnedResource } from "@shared/core";
import {
    estimateEndpoint,
    liveSkip,
    loadFixture,
    loadResource,
    replayFetch,
    runEndpoint,
    testResourceUnit,
    testSealedUnit,
} from "@shared/testing";

/**
 * Chains are SYNTHETIC, from E2B's OpenAPI (spec/openapi.yml,
 * spec/envd/envd.yaml), its lifecycle event docs and the open source Code
 * Interpreter server, read 2026-12-25.
 */
const fixtures = fromFileUrl(new URL("./fixtures/", import.meta.url));
const fixture = (name: string) => loadFixture(`${fixtures}${name}.json`);
const out = (value: Json) => value as Record<string, Json>;

const SANDBOX: OwnedResource = {
    resource: "e2b/sandbox",
    externalId: "sbx1",
    data: {
        template: "code-interpreter-v1",
        timeoutSeconds: 300,
        autoPause: false,
        cpuCount: 2,
        memoryMB: 1024,
    },
};
const VCPU = 0.000014;
const GIB = 0.0000045;

Deno.test("e2b run-code: create, execute, delete; billed for the seconds between", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("e2b#run-code"),
        input: { body: { code: "print('loading'); print('done'); 42" } },
        mode: "replay",
        fixture: await fixture("synthetic-run-code"),
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.output, {
        stdout: "loading\ndone\n",
        stderr: "",
        results: [{ text: "42", is_main_result: true }],
        error: null,
        timedOut: false,
    });
    // 6 s across midnight, plus the started one: 7 s of 2 vCPU and 1 GiB
    assertEquals(result.usage.evidence, { vcpu: 14, memory: 7 });
    assertAlmostEquals(
        result.usage.credits.default,
        14 * VCPU + 7 * GIB,
        1e-12,
    );
});

Deno.test("e2b run-code: an exception is data, and the size is read when create omits it", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("e2b#run-code"),
        input: { body: { code: "1/0" } },
        mode: "replay",
        fixture: await fixture("synthetic-run-code-error"),
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(
        (out(result.output).error as Record<string, Json>).name,
        "ZeroDivisionError",
    );
    assertEquals(result.usage.evidence, { vcpu: 4, memory: 1 });
});

Deno.test("e2b run-code: a run cut off by its limit is billed; a broken connection is an error; both delete the sandbox", async () => {
    const unit = await testSealedUnit("e2b#run-code");
    const chain = await fixture("synthetic-run-code-no-answer");
    const run = async (failure: Error) => {
        const replay = replayFetch(chain);
        const seen: string[] = [];
        const engine = new Engine({
            transport: directTransport({
                params: () => Promise.resolve({ apiKey: "test-key" }),
                fetch: (input, init) => {
                    const { method, headers } = init as unknown as {
                        method: string;
                        headers: Record<string, string>;
                    };
                    seen.push(`${method} ${input}`);
                    if (String(input).endsWith("/execute")) {
                        // the sandbox's own token goes there, never our key
                        assertEquals(headers["x-access-token"], "envd-token");
                        assertEquals(headers["X-API-Key"], undefined);
                        return Promise.reject(failure);
                    }
                    return replay(input, init);
                },
            }),
        });
        const result = await (await engine.load(unit)).run({
            body: { code: "while True: pass", timeoutSeconds: 30 },
        });
        assertEquals(seen.slice(-1), [
            "DELETE https://api.e2b.app/sandboxes/sbx1",
        ]);
        return result;
    };
    const late = await run(
        new DOMException("The signal has been aborted", "AbortError"),
    );
    assertEquals(late.httpStatus, 200);
    assertEquals(out(late.output).timedOut, true);
    assertEquals(late.usage.evidence, { vcpu: 62, memory: 31 });
    const broken = await run(new TypeError("connection refused"));
    assertEquals(broken.httpStatus, 502);
    assertEquals(broken.usage.credits, {});
});

Deno.test("e2b run-code: the estimate holds the whole time limit", async () => {
    const estimate = await estimateEndpoint(
        await testSealedUnit("e2b#run-code"),
        { body: { code: "1", timeoutSeconds: 100 } },
    );
    assertAlmostEquals(
        estimate.credits.default,
        200 * VCPU + 100 * GIB,
        1e-12,
    );
});

Deno.test("e2b create: provisions a private sandbox, free", async () => {
    const unit = await testSealedUnit("e2b#sandboxes");
    const result = await runEndpoint({
        unit,
        input: { body: {} },
        mode: "replay",
        fixture: await fixture("synthetic-create-sandbox"),
        resources: [],
    });
    assertEquals(result.httpStatus, 201);
    assertEquals(result.usage.credits, {});
    assertEquals(out(result.output).clientID, undefined);
    assertEquals(result.resources?.provisions, [{
        resource: "e2b/sandbox",
        externalId: "sbx1",
        data: SANDBOX.data,
    }]);
    const network = (unit.doc.input.schema.body?.properties as Record<
        string,
        { properties: { allowPublicTraffic: { default: boolean } } }
    >).network;
    assertEquals(network.properties.allowPublicTraffic.default, false);
});

Deno.test("e2b create: project-wide objects are refused before the wire", async () => {
    const unit = await testSealedUnit("e2b#sandboxes");
    for (
        const body of [
            { templateID: "someone-elses-template" },
            { volumeMounts: [{ name: "data", path: "/mnt" }] },
            { network: { rules: {} } },
        ]
    ) {
        await assertRejects(
            () =>
                runEndpoint({
                    unit,
                    input: { body: body as never },
                    mode: "replay",
                    resources: [],
                }),
            Error,
            "INVALID_INPUT",
        );
    }
});

Deno.test("e2b sandbox run-code: runs in the owned sandbox, free, and leaves it", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("e2b#sandboxes/{id}/run-code"),
        input: { pathParams: { id: "sbx1" }, body: { code: "x" } },
        mode: "replay",
        fixture: await fixture("synthetic-owned-run"),
        resources: [SANDBOX],
    });
    assertEquals(out(result.output).stdout, "loading\ndone\n");
    assertEquals(result.usage.credits, {});
});

Deno.test("e2b: another workspace's sandbox is a 404 on every route, upstream untouched", async () => {
    const id = { id: "sbx-other" };
    const calls: Array<[string, Record<string, unknown>]> = [
        ["sandboxes/{id}", {}],
        ["sandboxes/{id}/run-code", { body: { code: "x" } }],
        ["sandboxes/{id}/pause", { body: {} }],
        ["sandboxes/{id}/resume", { body: {} }],
        ["sandboxes/{id}/timeout", { body: { timeout: 60 } }],
        ["sandboxes/{id}/delete", {}],
        ["sandboxes/{id}/files/upload", {
            body: { path: "a", content_base64: "AA==" },
        }],
        ["sandboxes/{id}/files/download", { queryParams: { path: "a" } }],
    ];
    for (const [endpoint, input] of calls) {
        const result = await runEndpoint({
            unit: await testSealedUnit(`e2b#${endpoint}`),
            input: { pathParams: id, ...input },
            mode: "replay",
            resources: [SANDBOX],
        });
        assertEquals(result.httpStatus, 404, endpoint);
    }
});

Deno.test("e2b list-sandboxes: served from the ownership window only", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("e2b#list-sandboxes"),
        input: {},
        mode: "replay",
        resources: [SANDBOX],
    });
    assertEquals(out(result.output).count, 1);
});

Deno.test("e2b files: upload and download through the sandbox's own host", async () => {
    const up = await runEndpoint({
        unit: await testSealedUnit("e2b#sandboxes/{id}/files/upload"),
        input: {
            pathParams: { id: "sbx1" },
            body: { path: "/home/user/a.bin", content_base64: "AAEC" },
        },
        mode: "replay",
        fixture: await fixture("synthetic-files"),
        resources: [SANDBOX],
    });
    assertEquals(out(up.output).path, "/home/user/a.bin");
    const down = await runEndpoint({
        unit: await testSealedUnit("e2b#sandboxes/{id}/files/download"),
        input: {
            pathParams: { id: "sbx1" },
            queryParams: { path: "out.bin" },
        },
        mode: "replay",
        fixture: await fixture("synthetic-download"),
        resources: [SANDBOX],
    });
    assertEquals(down.output, { path: "out.bin", content_base64: "AAEC" });
});

Deno.test("e2b sandbox resource: verify, meter the running time only, idempotent release", async () => {
    const resource = await loadResource({
        unit: await testResourceUnit("e2b/sandbox"),
        mode: "replay",
        fixture: await fixture("synthetic-resource-ops"),
    });
    assertEquals(await resource.verify(SANDBOX), { active: true });
    const reading = await resource.reconcileUsage("compute", SANDBOX, {
        startIso: "2026-12-25T10:00:00.000Z",
        endIso: "2026-12-25T11:00:50.500Z",
    });
    // 100 s before the pause, 50.5 s since the resume
    assertAlmostEquals(
        reading.consumes.amount,
        150.5 * (2 * VCPU + GIB),
        1e-12,
    );
    assertEquals(await resource.release(SANDBOX), { released: true });
});

Deno.test("e2b sandbox resource: a window bills only its own share, and paused costs nothing", async () => {
    const resource = await loadResource({
        unit: await testResourceUnit("e2b/sandbox"),
        mode: "replay",
        fixture: await fixture("synthetic-meter-next-day"),
    });
    const window = {
        startIso: "2026-12-26T10:00:00.000Z",
        endIso: "2026-12-27T10:00:00.000Z",
    };
    const spill = await resource.reconcileUsage("compute", SANDBOX, window);
    assertAlmostEquals(
        spill.consumes.amount,
        10 * (2 * VCPU + GIB),
        1e-12,
    );
    const paused = await resource.reconcileUsage("compute", SANDBOX, window);
    assertEquals(paused.consumes.amount, 0);
});

Deno.test({
    name: "e2b#run-code live (gated on E2B_API_KEY)",
    ignore: liveSkip("e2b"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit("e2b#run-code"),
            input: { body: { code: "print(6 * 7)" } },
            mode: "live",
        });
        assertEquals(out(result.output).stdout, "42\n");
        assert(result.usage.credits.default > 0);
    },
});

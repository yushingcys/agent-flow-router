import {
    assert,
    assertAlmostEquals,
    assertEquals,
    assertRejects,
} from "@std/assert";
import { fromFileUrl } from "@std/path";
import type { Json, OwnedResource } from "@shared/core";
import {
    estimateEndpoint,
    liveSkip,
    loadEndpoint,
    loadFixture,
    loadResource,
    runEndpoint,
    testResourceUnit,
    testSealedUnit,
} from "@shared/testing";

/** Chains are SYNTHETIC, from the REST v4 OpenAPI (4.0.0) and the billing,
 *  session and proxy guides, read 2026-12-25. */
const fixtures = fromFileUrl(new URL("./fixtures/", import.meta.url));
const fixture = (name: string) => loadFixture(`${fixtures}${name}.json`);
const out = (value: Json) => value as Record<string, Json>;

const SESSION: OwnedResource = {
    resource: "browseruse/agent-session",
    externalId: "ses1",
    data: { task: "Get the title", openedAt: "2026-12-25T10:00:00Z" },
};
const BROWSER: OwnedResource = {
    resource: "browseruse/browser",
    externalId: "brw1",
    data: { timeoutAt: "2026-12-25T11:00:00Z", proxied: true },
};
const PROFILE: OwnedResource = {
    resource: "browseruse/browser-profile",
    externalId: "prf1",
    data: { name: "shop" },
};
const OWNED = [SESSION, BROWSER, PROFILE];

Deno.test("browseruse agent/run: polls, bills the settled model cost, opens a session", async () => {
    const unit = await testSealedUnit("browseruse#agent/run");
    const input = { body: { task: "Get the title", maxCostUsd: 1 } };
    assertEquals((await estimateEndpoint(unit, input)).credits.default, 1);
    const result = await runEndpoint({
        unit,
        input,
        mode: "replay",
        fixture: await fixture("synthetic-agent-run"),
        resources: [],
    });
    assertEquals(result.httpStatus, 200);
    assertAlmostEquals(result.usage.credits.default, 0.042, 1e-9);
    assertEquals(out(result.output).output, { title: "Example Domain" });
    assertEquals(result.resources?.provisions, [{
        resource: "browseruse/agent-session",
        externalId: "ses1",
        identifier: "Get the title",
        data: SESSION.data,
    }]);
});

Deno.test("browseruse agent/run: a follow-up keeps the session; a failed run is billed data", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("browseruse#agent/run"),
        input: {
            body: { task: "And now?", sessionId: "ses1", maxCostUsd: 1 },
        },
        mode: "replay",
        fixture: await fixture("synthetic-agent-follow-up"),
        resources: OWNED,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(out(result.output).status, "failed");
    assertAlmostEquals(result.usage.credits.default, 0.01, 1e-9);
    assertEquals(result.resources?.provisions ?? [], []);
    assert(!JSON.stringify(result.output).includes("cloud.browser-use.com"));
});

Deno.test("browseruse agent/run: another workspace's session or profile is a 404 before the wire", async () => {
    const unit = await testSealedUnit("browseruse#agent/run");
    for (
        const body of [
            { task: "x", maxCostUsd: 1, sessionId: "ses-other" },
            {
                task: "x",
                maxCostUsd: 1,
                browserSettings: { profileId: "prf-other" },
            },
        ]
    ) {
        const result = await runEndpoint({
            unit,
            input: { body: body as never },
            mode: "replay",
            resources: OWNED,
        });
        assertEquals(result.httpStatus, 404);
        assertEquals(result.usage.credits, {});
    }
});

Deno.test("browseruse agent/run: a cost cap is required, project-wide inputs are refused", async () => {
    const unit = await testSealedUnit("browseruse#agent/run");
    for (
        const body of [
            { task: "x" },
            { task: "x", maxCostUsd: 1, workspaceId: "wsp-other" },
            { task: "x", maxCostUsd: 1, opVaultId: "vault" },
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

Deno.test("browseruse agent/run: stopping cancels and settles what was used", async () => {
    const endpoint = await loadEndpoint({
        unit: await testSealedUnit("browseruse#agent/run"),
        input: {},
        mode: "replay",
        fixture: await fixture("synthetic-agent-stopped"),
    });
    const input = { body: { task: "Get the title", maxCostUsd: 1 } };
    const started = await endpoint.start(input);
    assert(started.kind === "RUNNING");
    const stopped = await endpoint.stop(input, started.state);
    assert(stopped.kind === "COMPLETED", stopped.kind);
    assertAlmostEquals(stopped.usage.credits.default, 0.02, 1e-9);
});

Deno.test("browseruse events: the latest run by default, never a run of another session", async () => {
    const unit = await testSealedUnit("browseruse#agent-sessions/events");
    const events = await runEndpoint({
        unit,
        input: { pathParams: { sessionId: "ses1" }, queryParams: { limit: 5 } },
        mode: "replay",
        fixture: await fixture("synthetic-events"),
        resources: OWNED,
    });
    assertEquals(out(events.output).nextAfter, 1);
    const foreign = await runEndpoint({
        unit,
        input: {
            pathParams: { sessionId: "ses1" },
            queryParams: { runId: "run9" },
        },
        mode: "replay",
        fixture: await fixture("synthetic-foreign-run-events"),
        resources: OWNED,
    });
    assertEquals(foreign.httpStatus, 404);
});

Deno.test("browseruse provision: rents a browser, free, without the project's costs", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("browseruse#browser-sessions/provision"),
        input: { body: { profileId: "prf1" } },
        mode: "replay",
        fixture: await fixture("synthetic-browser-created"),
        resources: OWNED,
    });
    assertEquals(result.httpStatus, 201);
    assertEquals(result.usage.credits, {});
    assertEquals("browserCost" in out(result.output), false);
    assertEquals(result.resources?.provisions, [{
        resource: "browseruse/browser",
        externalId: "brw1",
        data: BROWSER.data,
    }]);
});

Deno.test("browseruse: our balance never reaches the caller", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("browseruse#browser-sessions/provision"),
        input: { body: {} },
        mode: "replay",
        fixture: await fixture("synthetic-no-credits"),
        resources: [],
    });
    assertEquals(result.isProviderError, true);
    assert(!JSON.stringify(result.output).includes("billing"));
});

Deno.test("browseruse: foreign ids are a 404 on every gated route, upstream untouched", async () => {
    const calls: Array<[string, Record<string, string>, unknown?]> = [
        ["browser-sessions/get", { browserId: "x" }],
        ["browser-sessions/release", { browserId: "x" }],
        ["browser-sessions/downloads", { browserId: "x" }],
        ["browser-sessions/proxy", { browserId: "x" }, { rotate: true }],
        ["browser-profiles/release", { profileId: "x" }],
        ["agent-sessions/events", { sessionId: "x" }],
        ["agent-sessions/share", { sessionId: "x" }, { isActive: true }],
        ["agent-sessions/release", { sessionId: "x" }],
    ];
    for (const [id, pathParams, body] of calls) {
        const result = await runEndpoint({
            unit: await testSealedUnit(`browseruse#${id}`),
            input: {
                pathParams,
                ...(body !== undefined ? { body: body as never } : {}),
            },
            mode: "replay",
            resources: OWNED,
        });
        assertEquals(result.httpStatus, 404, id);
    }
});

Deno.test("browseruse lists: served from the ownership window only", async () => {
    for (
        const id of [
            "browser-sessions/list",
            "browser-profiles/list",
            "agent-sessions/list",
        ]
    ) {
        const result = await runEndpoint({
            unit: await testSealedUnit(`browseruse#${id}`),
            input: {},
            mode: "replay",
            resources: OWNED,
        });
        assertEquals(out(result.output).count, 1, id);
    }
});

Deno.test("browseruse browser resource: waits for late proxy traffic, bills once", async () => {
    const resource = await loadResource({
        unit: await testResourceUnit("browseruse/browser"),
        mode: "replay",
        fixture: await fixture("synthetic-browser-ops"),
    });
    assertEquals(await resource.verify(BROWSER), { active: true });
    await assertRejects(
        () => resource.release(BROWSER),
        Error,
        "waiting for its final proxy traffic",
    );
    assertEquals(await resource.release(BROWSER), { released: true });
    const bill = await resource.reconcileUsage("metered", BROWSER, {
        startIso: "2026-12-25T10:00:02.000Z",
        endIso: "2026-12-25T10:11:05.000Z",
    });
    assertAlmostEquals(bill.consumes.amount, 0.51, 1e-9);
    const later = await resource.reconcileUsage("metered", BROWSER, {
        startIso: "2026-12-26T10:00:02.000Z",
        endIso: "2026-12-27T10:00:02.000Z",
    });
    assertEquals(later.consumes.amount, 0);
    assertEquals(await resource.verify(BROWSER), {
        active: false,
        inactiveReason: "stopped",
    });
});

Deno.test("browseruse agent-session resource: each browser is billed in exactly one day", async () => {
    const resource = await loadResource({
        unit: await testResourceUnit("browseruse/agent-session"),
        mode: "replay",
        fixture: await fixture("synthetic-session-meter"),
    });
    const days = [
        "2026-12-25T10:07:00.000Z",
        "2026-12-26T10:07:00.000Z",
        "2026-12-27T10:07:00.000Z",
    ];
    const first = await resource.reconcileUsage("browser", SESSION, {
        startIso: days[0],
        endIso: days[1],
    });
    assertAlmostEquals(first.consumes.amount, 0.105, 1e-9);
    const second = { startIso: days[1], endIso: days[2] };
    const next = await resource.reconcileUsage("browser", SESSION, second);
    assertAlmostEquals(next.consumes.amount, 0.21, 1e-9);
    await assertRejects(
        () => resource.reconcileUsage("browser", SESSION, second),
        Error,
        "still open",
    );
});

Deno.test("browseruse agent-session resource: stops its browser before it is deleted", async () => {
    const resource = await loadResource({
        unit: await testResourceUnit("browseruse/agent-session"),
        mode: "replay",
        fixture: await fixture("synthetic-session-release"),
    });
    await assertRejects(
        () => resource.release(SESSION),
        Error,
        "stopping the session's browser",
    );
    assertEquals(await resource.release(SESSION), { released: true });
});

Deno.test({
    name: "browseruse profile live (gated on BROWSERUSE_API_KEY)",
    ignore: liveSkip("browseruse"),
    fn: async () => {
        const created = await runEndpoint({
            unit: await testSealedUnit("browseruse#browser-profiles/provision"),
            input: { body: { name: "live-test" } },
            mode: "live",
            resources: [],
        });
        assertEquals(created.isProviderError, false);
        const profileId = created.resources!.provisions![0].externalId;
        const deleted = await runEndpoint({
            unit: await testSealedUnit("browseruse#browser-profiles/release"),
            input: { pathParams: { profileId } },
            mode: "live",
            resources: [{ ...PROFILE, externalId: profileId }],
        });
        assertEquals(deleted.isProviderError, false);
    },
});

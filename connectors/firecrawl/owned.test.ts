import {
    assert,
    assertAlmostEquals,
    assertEquals,
    assertRejects,
} from "@std/assert";
import { fromFileUrl } from "@std/path";
import type { Json, OwnedResource, RunInput } from "@shared/core";
import {
    fixtureReader,
    loadFixture,
    loadResource,
    runEndpoint,
    testBundle,
    testResourceUnit,
    testSealedUnit,
} from "@shared/testing";
import { directTransport, Engine } from "@agent-flow/connector-engine";

/**
 * Monitors, interact browser sessions and browser profiles: what bills, and
 * that a caller only ever reaches what it owns. Chains are SYNTHETIC,
 * shaped after docs.firecrawl.dev and its OpenAPI file, read 2026-12-25.
 */

const fixture = (name: string) =>
    loadFixture(
        fromFileUrl(new URL(`./fixtures/${name}.json`, import.meta.url)),
    );
/** A one-off chain for a branch no recorded shape covers. */
const chain = (...calls: [string, string, number, Json][]) => ({
    name: "synthetic-inline",
    description: "SYNTHETIC: one branch, stated in the test",
    calls: calls.map(([method, url, status, body]) => ({
        req: { method, url },
        res: { status, body },
    })),
});
const out = (value: Json) => value as Record<string, Json>;

const MONITOR: OwnedResource = {
    resource: "firecrawl/monitor",
    externalId: "019df960-06e7-7383-9d89-82c0113dc31a",
    data: { name: "Blog monitor", cron: "*/30 * * * *", timezone: "UTC" },
};
const PROFILE: OwnedResource = {
    resource: "firecrawl/browser-profile",
    externalId: "af-profile-run_1",
    data: { label: "Work CRM" },
};
const SESSION: OwnedResource = {
    resource: "firecrawl/interact-session",
    externalId: "550e8400-e29b-41d4-a716-446655440000",
    data: { ttl: 600, activityTtl: 300, profile: PROFILE.externalId },
};
const monitorPath = { monitorId: MONITOR.externalId };
const sessionPath = { sessionId: SESSION.externalId };

const MONITOR_BODY = {
    name: "Blog monitor",
    schedule: { text: "every 30 minutes" },
    goal: "A new post is published",
    targets: [{ type: "scrape", urls: ["https://example.com/blog"] }],
};

const refuses = async (id: string, body: Json, why: string) => {
    const unit = await testSealedUnit(id);
    await assertRejects(
        () => runEndpoint({ unit, input: { body }, mode: "replay" }),
        Error,
        "INVALID_INPUT",
        why,
    );
};

Deno.test("firecrawl owned: every endpoint is free; the resources bill", async () => {
    const bundle = await testBundle();
    const ids = Object.keys(bundle.endpoints).filter((id) =>
        /^firecrawl#(monitors|interact|browser-profiles)\//.test(id)
    );
    assertEquals(ids.length, 13);
    for (const id of ids) {
        assertEquals(bundle.endpoints[id].usage.model, { kind: "FREE" }, id);
        assert(bundle.endpoints[id].resources !== undefined, id);
    }
});

Deno.test("firecrawl owned: an id you do not own is a 404 and never reaches Firecrawl", async () => {
    const check = "019df960-5f2a-75fb-a98b-bd2d32ca67d4";
    const keyed: [string, RunInput][] = [
        ["monitors/{monitorId}", { pathParams: monitorPath }],
        ["monitors/{monitorId}/checks", { pathParams: monitorPath }],
        ["monitors/{monitorId}/checks/{checkId}", {
            pathParams: { ...monitorPath, checkId: check },
        }],
        ["monitors/{monitorId}/pause", { pathParams: monitorPath, body: {} }],
        ["monitors/{monitorId}/release", { pathParams: monitorPath }],
        ["interact/execute", { pathParams: sessionPath, body: { code: "1" } }],
        ["interact/release", { pathParams: sessionPath }],
        ["browser-profiles/release", {
            pathParams: { name: PROFILE.externalId },
        }],
        // the optional profile is checked in the run, not by a keyed binding
        ["interact/create", {
            body: { profile: { name: PROFILE.externalId } },
        }],
    ];
    for (const [id, input] of keyed) {
        const result = await runEndpoint({
            unit: await testSealedUnit("firecrawl#" + id),
            input,
            mode: "replay", // no fixture: any upstream call would fail
            resources: [],
        });
        assertEquals(result.httpStatus, 404, id);
        assertEquals(result.resources, undefined, id);
    }
});

Deno.test("firecrawl: a raw profile name is refused wherever pages are scraped", async () => {
    const profile = { name: "my-app" };
    const url = "https://example.com";
    await refuses("firecrawl#scrape", { url, profile }, "scrape");
    await refuses("firecrawl#batch/scrape", { urls: [url], profile }, "batch");
    await refuses(
        "firecrawl#crawl",
        { url, limit: 1, scrapeOptions: { profile } },
        "crawl",
    );
    await refuses(
        "firecrawl#search",
        { query: "x", limit: 1, scrapeOptions: { profile } },
        "search",
    );
    await refuses("firecrawl#monitors/create", {
        ...MONITOR_BODY,
        targets: [{ type: "scrape", urls: [url], scrapeOptions: { profile } }],
    }, "monitor");
});

Deno.test("firecrawl#monitors/create: free, and seeds the monitor", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("firecrawl#monitors/create"),
        input: { body: MONITOR_BODY },
        mode: "replay",
        fixture: await fixture("synthetic-monitor-created"),
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    assertEquals(result.resources?.provisions, [{
        ...MONITOR,
        identifier: "Blog monitor",
    }]);
});

Deno.test("firecrawl#monitors/create: unbounded crawls and the shared Slack are refused", async () => {
    const id = "firecrawl#monitors/create";
    const crawl = { type: "crawl", url: "https://example.com" };
    await refuses(id, { ...MONITOR_BODY, targets: [crawl] }, "no page limit");
    await refuses(id, {
        ...MONITOR_BODY,
        notification: { slack: { enabled: true, channelId: "C1" } },
    }, "slack");
    await refuses(id, { ...MONITOR_BODY, retentionDays: 1 }, "retention");
});

Deno.test("firecrawl#monitors/list: served from the ownership window only", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("firecrawl#monitors/list"),
        input: {},
        mode: "replay",
        resources: [MONITOR, SESSION],
    });
    assertEquals(result.output, {
        count: 1,
        monitors: [{ ...monitorPath, ...out(MONITOR.data) }],
    });
});

Deno.test("firecrawl#monitors/{monitorId}/pause: sends only a status, paused unless asked", async () => {
    const sent: string[] = [];
    const loaded = await new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "k" }),
            fetch: (url, init) => {
                const { method, body } = init as RequestInit;
                sent.push(`${method} ${url} ${body}`);
                return Promise.resolve(
                    new Response('{"success":true}', {
                        headers: { "content-type": "application/json" },
                    }),
                );
            },
        }),
        resources: fixtureReader([MONITOR]),
    }).load(await testSealedUnit("firecrawl#monitors/{monitorId}/pause"));
    await loaded.run({ pathParams: monitorPath, body: {} });
    await loaded.run({ pathParams: monitorPath, body: { status: "active" } });
    const at = "PATCH https://api.firecrawl.dev/v2/monitor/" +
        MONITOR.externalId;
    assertEquals(sent, [
        `${at} {"status":"paused"}`,
        `${at} {"status":"active"}`,
    ]);
});

Deno.test("firecrawl#monitors/{monitorId}/release: marks the release, calls nothing", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("firecrawl#monitors/{monitorId}/release"),
        input: { pathParams: monitorPath },
        mode: "replay",
        resources: [MONITOR],
    });
    assertEquals(result.httpStatus, 202);
    assertEquals(result.resources?.releases, [{
        resource: MONITOR.resource,
        externalId: MONITOR.externalId,
    }]);
});

Deno.test("firecrawl/monitor: a day bills the checks that finished in it; release settles today, then deletes", async () => {
    const ops = await fixture("synthetic-monitor-ops");
    // fixture files may not carry a Date header; the pause answers with one
    ops.calls[2].res.headers = { date: "Sat, 26 Dec 2026 00:20:00 GMT" };
    const resource = await loadResource({
        unit: await testResourceUnit("firecrawl/monitor"),
        mode: "replay",
        fixture: ops,
    });
    assertEquals(await resource.verify(MONITOR), { active: true });
    const day = await resource.reconcileUsage("checks", MONITOR, {
        startIso: "2026-12-25T00:00:00.000Z",
        endIso: "2026-12-26T00:00:00.000Z",
    });
    assertEquals(day.consumes, { credit: "default", amount: 3 });
    assertEquals(await resource.release(MONITOR), {
        released: true,
        settledUsage: { checks: { credit: "default", amount: 7 } },
    });
});

Deno.test("firecrawl/monitor: a running check holds the release; a deleted monitor is done", async () => {
    const at = "{{request.origin}}/v2/monitor/" + MONITOR.externalId;
    const running = await loadResource({
        unit: await testResourceUnit("firecrawl/monitor"),
        mode: "replay",
        fixture: {
            name: "synthetic-running",
            description: "SYNTHETIC: paused with a check still running",
            calls: [{
                req: { method: "PATCH", url: at },
                res: {
                    status: 200,
                    headers: { date: "Fri, 25 Dec 2026 10:00:00 GMT" },
                    body: { success: true },
                },
            }, {
                req: { method: "GET", url: at + "/checks?limit=100&offset=0" },
                res: {
                    status: 200,
                    body: { success: true, data: [{ status: "running" }] },
                },
            }],
        },
    });
    await assertRejects(() => running.release(MONITOR), Error, "still running");
    const gone = await loadResource({
        unit: await testResourceUnit("firecrawl/monitor"),
        mode: "replay",
        fixture: chain(["PATCH", at, 404, { success: false }]),
    });
    assertEquals(await gone.release(MONITOR), { released: true });
});

Deno.test("firecrawl#interact/create: free, seeds the timeouts the meter needs", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("firecrawl#interact/create"),
        input: { body: { profile: { name: PROFILE.externalId } } },
        mode: "replay",
        fixture: await fixture("synthetic-interact-created"),
        resources: [PROFILE],
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    assertEquals(result.resources?.provisions, [SESSION]);
    assert(typeof out(result.output).cdpUrl === "string");
});

Deno.test("firecrawl#interact/list: only your rows, without the control URLs", async () => {
    const unit = await testSealedUnit("firecrawl#interact/list");
    const result = await runEndpoint({
        unit,
        input: {},
        mode: "replay",
        fixture: await fixture("synthetic-interact-list"),
        resources: [SESSION],
    });
    assertEquals(result.output, {
        success: true,
        sessions: [{
            ...sessionPath,
            status: "active",
            createdAt: "2026-12-25T10:00:00Z",
            lastActivity: "2026-12-25T10:04:00Z",
            ...out(SESSION.data),
        }],
    });
    const none = await runEndpoint({
        unit,
        input: {},
        mode: "replay",
        resources: [],
    });
    assertEquals(none.output, { success: true, sessions: [] });
});

Deno.test("firecrawl#interact/release: a session that already timed out releases cleanly", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("firecrawl#interact/release"),
        input: { pathParams: sessionPath },
        mode: "replay",
        fixture: chain([
            "DELETE",
            "{{request.origin}}/v2/interact/" + SESSION.externalId,
            404,
            { success: false },
        ]),
        resources: [SESSION],
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.resources?.releases?.length, 1);
});

Deno.test("firecrawl/interact-session: bills its lifetime, a minute at least, once", async () => {
    const resource = await loadResource({
        unit: await testResourceUnit("firecrawl/interact-session"),
        mode: "replay",
        fixture: await fixture("synthetic-interact-ops"),
    });
    const credits = async (startIso: string, endIso: string) =>
        (await resource.reconcileUsage("minutes", SESSION, {
            startIso,
            endIso,
        })).consumes.amount;
    assertEquals(await resource.verify(SESSION), { active: true });
    // 20 s in: the one-minute minimum
    assertEquals(
        await credits("2026-12-25T10:00:01.000Z", "2026-12-25T10:00:20.000Z"),
        2,
    );
    assertEquals(await resource.release(SESSION), { released: true });
    assertEquals(await resource.release(SESSION), { released: true });
    // idle since 10:01 with a 5-minute limit: ended at 10:06, not at the
    // window's end, and the next day's window has nothing left to bill
    assertAlmostEquals(
        await credits("2026-12-25T10:00:01.000Z", "2026-12-26T10:00:01.000Z"),
        12,
    );
    assertEquals(
        await credits("2026-12-26T10:00:01.000Z", "2026-12-26T10:01:00.000Z"),
        0,
    );
});

Deno.test("firecrawl#browser-profiles/provision: mints the name, calls nothing", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("firecrawl#browser-profiles/provision"),
        input: { body: { label: "Work CRM" } },
        mode: "replay",
    });
    const name = String(out(result.output).name);
    assert(/^af-profile-.{8,}$/.test(name) && name.length <= 128);
    assertEquals(result.resources?.provisions, [{
        resource: PROFILE.resource,
        externalId: name,
        identifier: "Work CRM",
        data: { label: "Work CRM" },
    }]);
});

Deno.test("firecrawl#browser-profiles/release: refused while a session could save it again", async () => {
    const unit = await testSealedUnit("firecrawl#browser-profiles/release");
    const input = { pathParams: { name: PROFILE.externalId } };
    const active = "{{request.origin}}/v2/interact?status=active";
    const busy = await runEndpoint({
        unit,
        input,
        mode: "replay",
        fixture: chain(["GET", active, 200, {
            success: true,
            sessions: [{ id: SESSION.externalId }],
        }]),
        resources: [PROFILE, SESSION],
    });
    assertEquals(busy.httpStatus, 409);
    assertEquals(busy.resources, undefined);
    // the session has ended, and nothing was ever saved: still released
    const done = await runEndpoint({
        unit,
        input,
        mode: "replay",
        fixture: chain(
            ["GET", active, 200, { success: true, sessions: [] }],
            [
                "DELETE",
                "{{request.origin}}/v2/interact/profiles/" +
                PROFILE.externalId,
                404,
                { success: false },
            ],
        ),
        resources: [PROFILE, SESSION],
    });
    assertEquals(done.httpStatus, 200);
    assertEquals(done.resources?.releases?.length, 1);
});

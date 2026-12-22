import { assertEquals, assertRejects } from "@std/assert";
import type { Json } from "@shared/core";
import { directTransport, Engine } from "@agent-flow/connector-engine";
import { liveSkip, runEndpoint, testSealedUnit } from "@shared/testing";

/** Load an endpoint against one canned response and record what was sent. */
async function load(id: string, body: Json = {}, status = 200) {
    const sent: { url: URL; method?: string; headers: Headers }[] = [];
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "test-key" }),
            fetch: (url, init) => {
                sent.push({
                    url: new URL(String(url)),
                    method: init?.method,
                    headers: new Headers(init?.headers),
                });
                return Promise.resolve(
                    new Response(JSON.stringify(body), {
                        status,
                        headers: { "content-type": "application/json" },
                    }),
                );
            },
        }),
    });
    return { sent, endpoint: await engine.load(await testSealedUnit(id)) };
}

const rows = (n: number) =>
    Array.from({ length: n }, (_, i) => ({ slug: `row-${i}` }));

Deno.test("fundmomentum#funds: sends filters and X-API-Key, bills per fund returned", async () => {
    const { sent, endpoint } = await load("fundmomentum#funds", {
        results: rows(3),
    });
    const input = { queryParams: { stage: "seed", country: "Germany" } };
    assertEquals((await endpoint.estimate(input)).credits, { default: 10 });
    const result = await endpoint.run(input);
    assertEquals(result.usage, {
        credits: { default: 3 },
        evidence: { RESULT: 3 },
    });
    const { url, method, headers } = sent[0];
    assertEquals(method, "GET");
    assertEquals(
        url.origin + url.pathname,
        "https://fundmomentum.vc/_api/v1/funds",
    );
    assertEquals(Object.fromEntries(url.searchParams), {
        stage: "seed",
        country: "Germany",
        limit: "10",
    });
    assertEquals(headers.get("x-api-key"), "test-key");
});

Deno.test("fundmomentum#lps: bills per LP, coverage is free", async () => {
    const lps = await load("fundmomentum#lps", { results: rows(2) });
    const input = {
        queryParams: { lp_type: "Pension fund", limit: 5 },
    };
    assertEquals((await lps.endpoint.estimate(input)).credits, { default: 5 });
    assertEquals((await lps.endpoint.run(input)).usage.credits, {
        default: 2,
    });
    const coverage = await load("fundmomentum#lps/coverage", { matched: 42 });
    assertEquals((await coverage.endpoint.run({})).usage.credits, {});
});

for (
    const [id, input, credits] of [
        ["fundmomentum#funds/detail", { queryParams: { slug: "a" } }, 1],
        ["fundmomentum#funds/signals", { queryParams: { slug: "a" } }, 10],
        ["fundmomentum#funds/gps", { queryParams: { slug: "a" } }, 10],
        ["fundmomentum#match", { body: { description: "AI infra" } }, 25],
    ] as const
) {
    Deno.test(`${id}: flat ${credits} credits, 404 is free`, async () => {
        const ok = await load(id, { name: "A" });
        assertEquals((await ok.endpoint.estimate(input)).credits, {
            default: credits,
        });
        assertEquals((await ok.endpoint.run(input)).usage.credits, {
            default: credits,
        });
        const missing = await load(id, {
            error: { code: "not_found", message: "Unknown fund" },
        }, 404);
        const result = await missing.endpoint.run(input);
        assertEquals(result.isProviderError, true);
        assertEquals(result.usage, { credits: {}, evidence: {} });
    });
}

Deno.test("fundmomentum#changes: one credit with rows, free when empty or unchanged", async () => {
    for (
        const [body, credits] of [
            [{ changes: rows(2) }, { default: 1 }],
            [{ changes: [] }, {}],
            [{ unchanged: true }, {}],
        ] as [Json, Record<string, number>][]
    ) {
        const { endpoint } = await load("fundmomentum#changes", body);
        const result = await endpoint.run({
            queryParams: { change_type: "created,close_updated" },
        });
        assertEquals(result.usage.credits.default ?? 0, credits.default ?? 0);
    }
});

Deno.test("fundmomentum: rejects an over-cap limit and a bad change type before sending", async () => {
    const funds = await load("fundmomentum#funds");
    await assertRejects(() =>
        funds.endpoint.run({ queryParams: { limit: 26 } })
    );
    const changes = await load("fundmomentum#changes");
    await assertRejects(() =>
        changes.endpoint.run({ queryParams: { change_type: "deleted" } })
    );
    assertEquals(funds.sent.length + changes.sent.length, 0);
});

Deno.test({
    name: "fundmomentum#lps/coverage live: returns counts for free",
    ignore: liveSkip("fundmomentum"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit("fundmomentum#lps/coverage"),
            input: { queryParams: { country: "Germany" } },
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
        assertEquals(result.usage.credits, {});
    },
});

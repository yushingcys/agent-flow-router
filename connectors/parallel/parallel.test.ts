import { assertEquals, assertRejects } from "@std/assert";
import type { Json } from "@shared/core";
import { directTransport, Engine } from "@agent-flow/connector-engine";
import { liveSkip, runEndpoint, testSealedUnit } from "@shared/testing";

interface Sent {
    url: string;
    method?: string;
    headers: Headers;
    body: Json;
}

/** Load an endpoint against one canned response and record what was sent. */
async function load(id: string, body: Json = {}, status = 200) {
    const sent: Sent[] = [];
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "test-key" }),
            fetch: (url, init) => {
                sent.push({
                    url: String(url),
                    method: init?.method,
                    headers: new Headers(init?.headers),
                    body: JSON.parse(String(init?.body)),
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
    Array.from({ length: n }, (_, i) => ({ url: `https://example.com/${i}` }));

const SF = { country_code: "US", near: "San Francisco" };

/** id, vendor path, smallest valid body, price in dollars. */
const FLAT: [string, string, Json, number][] = [
    ["parallel#flights/search", "/v1/flights/search", {
        origin: "SFO",
        destination: "NYC",
        departure_date: "2027-01-16",
    }, 0.005],
    ["parallel#hotels/search", "/v1/hotels/search", {
        location: SF,
        check_in_date: "2027-01-16",
        check_out_date: "2027-01-18",
    }, 0.005],
    ["parallel#shopping/search", "/v1/shopping/search", {
        search_queries: ["trail running shoes"],
    }, 0.005],
    ["parallel#decisions", "/v1/decisions", {
        state: { company: "Clay" },
        questions: {
            has_cli: { type: "noul", instructions: "Is there a CLI?" },
        },
    }, 0.001],
];

for (const [id, path, body, dollars] of FLAT) {
    Deno.test(`${id}: posts the body unchanged with x-api-key and bills a flat fee`, async () => {
        const { sent, endpoint } = await load(id, { results: rows(20) });
        assertEquals((await endpoint.estimate({ body })).credits, {
            default: dollars,
        });
        const result = await endpoint.run({ body });
        assertEquals(result.usage.credits, { default: dollars });
        assertEquals(sent.length, 1);
        assertEquals(sent[0].url, `https://api.parallel.ai${path}`);
        assertEquals(sent[0].method, "POST");
        assertEquals(sent[0].headers.get("x-api-key"), "test-key");
        assertEquals(sent[0].body, body);
    });
}

for (
    const [id, body] of [
        ["parallel#images/search", { search_queries: ["red panda"] }],
        ["parallel#places/search", { query: "ramen", location: SF }],
    ] as [string, Record<string, Json>][]
) {
    Deno.test(`${id}: fast costs $0.001, the default and advanced $0.005`, async () => {
        const { endpoint } = await load(id, { results: rows(20) });
        for (
            const [mode, dollars] of [
                [undefined, 0.005],
                ["advanced", 0.005],
                ["fast", 0.001],
            ] as const
        ) {
            const input = { body: { ...body, ...(mode ? { mode } : {}) } };
            assertEquals((await endpoint.estimate(input)).credits, {
                default: dollars,
            });
            assertEquals((await endpoint.run(input)).usage.credits, {
                default: dollars,
            });
        }
    });
}

Deno.test("parallel#search: base follows mode, results above 10 are extra", async () => {
    const query = { search_queries: ["solid-state batteries"] };
    const ten = (await load("parallel#search", { results: rows(10) })).endpoint;
    assertEquals((await ten.run({ body: query })).usage, {
        credits: { default: 0.005 },
        evidence: { request: 5 },
    });
    for (const mode of ["turbo", "fast"]) {
        const result = await ten.run({ body: { ...query, mode } });
        assertEquals(result.usage.evidence, { request: 1 });
    }

    // Holds the requested 20, settles the 14 that came back.
    const more = (await load("parallel#search", { results: rows(14) }))
        .endpoint;
    const input = {
        body: {
            ...query,
            mode: "fast",
            advanced_settings: { max_results: 20 },
        },
    };
    assertEquals((await more.estimate(input)).evidence, {
        request: 1,
        additional_result: 10,
    });
    assertEquals((await more.run(input)).usage.evidence, {
        request: 1,
        additional_result: 4,
    });
});

Deno.test("parallel#extract: holds every URL, bills only the pages returned", async () => {
    const { endpoint } = await load("parallel#extract", {
        results: rows(2),
        errors: [{ url: "https://example.com/gone" }],
    });
    const urls = rows(3).map((r) => r.url);
    assertEquals((await endpoint.estimate({ body: { urls } })).evidence, {
        CREDIT: 3,
    });
    assertEquals((await endpoint.run({ body: { urls } })).usage.evidence, {
        CREDIT: 2,
    });
    const advanced = { body: { urls, mode: "advanced" } };
    assertEquals((await endpoint.run(advanced)).usage.evidence, {
        CREDIT: 10,
    });
});

Deno.test("parallel#entity-search: 100 results included, the rest metered", async () => {
    const body = { entity_type: "people", objective: "heads of growth" };
    const included = await load("parallel#entity-search", {
        entities: rows(100),
    });
    assertEquals((await included.endpoint.run({ body })).usage, {
        credits: { default: 0.005 },
        evidence: { call: 1 },
    });
    assertEquals(
        included.sent[0].url,
        "https://api.parallel.ai/v1beta/findall/entity-search",
    );
    const more = await load("parallel#entity-search", { entities: rows(150) });
    const input = { body: { ...body, match_limit: 300 } };
    assertEquals((await more.endpoint.estimate(input)).evidence, {
        call: 1,
        additional_result: 200,
    });
    assertEquals((await more.endpoint.run(input)).usage.evidence, {
        call: 1,
        additional_result: 50,
    });
});

Deno.test("parallel: both error envelopes are data at zero cost", async () => {
    for (
        const [status, body] of [
            [401, { code: 16, message: "Invalid API key (C.1)" }],
            [422, {
                type: "error",
                error: { ref_id: "x", message: "Request validation error" },
            }],
        ] as [number, Json][]
    ) {
        const { endpoint } = await load("parallel#search", body, status);
        const result = await endpoint.run({ body: { search_queries: ["x"] } });
        assertEquals(result.httpStatus, status);
        assertEquals(result.isProviderError, true);
        assertEquals(result.usage, { credits: {}, evidence: {} });
    }
});

Deno.test("parallel: rejects a location the vendor deprecated before sending", async () => {
    const { sent, endpoint } = await load("parallel#places/search");
    await assertRejects(() =>
        endpoint.run({ body: { query: "ramen", location: "Tokyo" } })
    );
    assertEquals(sent.length, 0);
});

Deno.test({
    name: "parallel#search live: returns results at the fast price",
    ignore: liveSkip("parallel"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit("parallel#search"),
            input: { body: { search_queries: ["Deno runtime"], mode: "fast" } },
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
        assertEquals(result.usage.credits, { default: 0.001 });
    },
});

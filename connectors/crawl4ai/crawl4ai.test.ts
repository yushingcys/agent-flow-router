import { assert, assertAlmostEquals, assertEquals } from "@std/assert";
import { fromFileUrl } from "@std/path";
import { directTransport, Engine } from "@agent-flow/connector-engine";
import {
    estimateEndpoint,
    liveSkip,
    loadEndpoint,
    loadFixture,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";

/**
 * Chains are SYNTHETIC, from the public tool definitions
 * (api.crawl4ai.com/tools/{id}) and crawl4ai.com/llms-full.txt, read
 * 2026-12-25.
 */
const fixtures = fromFileUrl(new URL("./fixtures/", import.meta.url));
const fixture = (name: string) => loadFixture(`${fixtures}${name}.json`);
const out = (value: unknown) => value as Record<string, unknown>;

Deno.test("crawl4ai: every endpoint settles from the vendor's own meter", async () => {
    const bundle = await testBundle();
    const docs = Object.entries(bundle.endpoints)
        .filter(([id]) => id.startsWith("crawl4ai#"));
    assertEquals(docs.length, 66);
    const evidence = docs[0][1].usage.evidence.$fn.key;
    for (const [id, doc] of docs) {
        assertEquals(doc.usage.evidence.$fn.key, evidence, id);
        assertEquals(doc.request.method, "POST", id);
        const props = Object.keys(
            (doc.input.schema.body as { properties: object }).properties,
        );
        assert(!props.includes("session"), `${id} takes a login session`);
    }
});

Deno.test("crawl4ai#amazon/product: rows out, plumbing stripped, metered cost", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("crawl4ai#amazon/product"),
        input: { body: { product: "B0F5HSNDXF" } },
        mode: "replay",
        fixture: await fixture("synthetic-rows-ok"),
    });
    assertAlmostEquals(result.usage.credits.default, 1.61, 1e-9);
    assertEquals(result.usage.evidence, { CREDIT: 1610 });
    assertEquals(Object.keys(out(result.output)), ["rows"]);
});

Deno.test("crawl4ai: a run that finds nothing is free, not the list price", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("crawl4ai#amazon/product"),
        input: { body: { product: "B000000000" } },
        mode: "replay",
        fixture: await fixture("synthetic-rows-empty"),
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage.credits, {});
});

Deno.test("crawl4ai: a next page sends the cursor alone, without the materialized limit", async () => {
    const unit = await testSealedUnit("crawl4ai#reddit/search");
    const seen: unknown[] = [];
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "test-key" }),
            fetch: (_url, init) => {
                seen.push(
                    JSON.parse(String((init as { body?: unknown })?.body)),
                );
                return Promise.resolve(Response.json({
                    usage: { credits: 0 },
                }));
            },
        }),
    });
    const endpoint = await engine.load(unit);
    await endpoint.run({ body: { query: "rust" } });
    await endpoint.run({ body: { query: "rust", cursor: "c1" } });
    assertEquals(seen, [{ query: "rust", limit: 25 }, { cursor: "c1" }]);
});

Deno.test("crawl4ai: our balance and payment links never reach the caller", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("crawl4ai#web/search"),
        input: { body: { q: "rust" } },
        mode: "replay",
        fixture: await fixture("synthetic-no-credit"),
    });
    assertEquals(result.isProviderError, true);
    assertEquals(result.usage.credits, {});
    const text = JSON.stringify(result.output);
    assert(!text.includes("pay.crawl4ai.com") && !text.includes("-0.5"), text);
});

Deno.test("crawl4ai: a blocked site keeps its reason", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("crawl4ai#web/scrape"),
        input: { body: { url: "https://example.com" } },
        mode: "replay",
        fixture: await fixture("synthetic-target-blocked"),
    });
    assertEquals(result.httpStatus, 424);
    assertEquals(out(result.output).code, "target_blocked");
    assertEquals(out(result.output).message, "The site refused every fetch.");
});

Deno.test("crawl4ai#web/site: polls the job, follows results_next, bills the whole job", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("crawl4ai#web/site"),
        input: { body: { url: "https://example.com/", max_pages: 3 } },
        mode: "replay",
        fixture: await fixture("synthetic-job-done"),
    });
    assertEquals(result.httpStatus, 200);
    assertAlmostEquals(result.usage.credits.default, 0.9, 1e-9);
    const rows = out(result.output).rows as Array<{ url: string }>;
    assertEquals(rows.map((row) => row.url), [
        "https://example.com/0",
        "https://example.com/1",
        "https://example.com/2",
    ]);
});

Deno.test("crawl4ai#web/site: stopping settles what the job already charged", async () => {
    const endpoint = await loadEndpoint({
        unit: await testSealedUnit("crawl4ai#web/site"),
        input: {},
        mode: "replay",
        fixture: await fixture("synthetic-job-stopped"),
    });
    const input = { body: { url: "https://example.com/", max_pages: 3 } };
    const started = await endpoint.start(input);
    assert(started.kind === "RUNNING");
    const stopped = await endpoint.stop(input, started.state);
    assert(stopped.kind === "COMPLETED", stopped.kind);
    assertAlmostEquals(stopped.usage.credits.default, 0.7, 1e-9);
});

Deno.test("crawl4ai: estimates follow the published rules", async () => {
    const cost = async (id: string, body: Record<string, unknown>) =>
        (await estimateEndpoint(
            await testSealedUnit(`crawl4ai#${id}`),
            { body: body as never },
        )).credits.default;
    const url = "https://example.com";
    assertAlmostEquals(await cost("web/scrape", { url }), 0.1, 1e-9);
    assertAlmostEquals(
        await cost("web/scrape", { url, engine: "browser", proxy: "extra" }),
        3.2,
        1e-9,
    );
    assertAlmostEquals(await cost("web/serp", { q: "x", num: 30 }), 3.36, 1e-9);
    assertAlmostEquals(
        await cost("web/site", { url, max_pages: 50 }),
        5.6,
        1e-9,
    );
    assertAlmostEquals(
        await cost("web/scrape-batch", { urls: [url, url] }),
        1,
        1e-9,
    );
    assertAlmostEquals(
        await cost("web/extract", { url, max_credits: 8 }),
        8,
        1e-9,
    );
    assertAlmostEquals(
        await cost("youtube/comments", { video: "x" }),
        2.5,
        1e-9,
    );
    assertAlmostEquals(
        await cost("x/user-tweets", { username: "x", limit: 100 }),
        4.5,
        1e-9,
    );
    assertAlmostEquals(
        await cost("linkedin/jobs", { query: "x", limit: 10 }),
        6,
        1e-9,
    );
    assertAlmostEquals(
        await cost("google/maps-reviews", { place: "x", limit: 100 }),
        6.5,
        1e-9,
    );
});

Deno.test({
    name: "crawl4ai#web/scrape live (gated on CRAWL4AI_API_KEY)",
    ignore: liveSkip("crawl4ai"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit("crawl4ai#web/scrape"),
            input: { body: { url: "https://example.com" } },
            mode: "live",
        });
        assertEquals(
            result.isProviderError,
            false,
            JSON.stringify(result.output),
        );
    },
});

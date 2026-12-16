import { assert, assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import {
    liveSkip,
    loadFixture,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";
import { directTransport, Engine } from "@agent-flow/connector-engine";

const HERE = fromFileUrl(new URL("./", import.meta.url));

async function estimateFor(
    id: string,
    input: {
        pathParams?: Record<string, string>;
        queryParams?: Record<string, string | number | boolean>;
    },
) {
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "af_pat_test" }),
            fetch: () => Promise.reject(new Error("estimate must not do IO")),
        }),
    });
    const loaded = await engine.load(await testSealedUnit(id));
    return loaded.estimate(input);
}

Deno.test("appfigures: bundle contains search, product, ratings, and estimates endpoints", async () => {
    const bundle = await testBundle();
    const ids = Object.keys(bundle.endpoints)
        .filter((id) => id.startsWith("appfigures#"))
        .sort();
    assertEquals(ids, [
        "appfigures#products/search/{term}",
        "appfigures#products/{id}",
        "appfigures#reports/estimates",
        "appfigures#reports/ratings",
    ]);
});

Deno.test("appfigures#products/search/{term}: returns matches and settles 1 call", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-search-ok.json`,
    );
    const result = await runEndpoint({
        unit: await testSealedUnit("appfigures#products/search/{term}"),
        input: {
            pathParams: { term: "duolingo" },
            queryParams: { filter: "ios", count: 10 },
        },
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.isProviderError, false);
    assertEquals(result.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });
    const out = result.output as Record<string, unknown>[];
    assertEquals(out[0].id, 40749212101);
});

Deno.test("appfigures#products/{id}: returns product metadata and settles 1 call", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-product-ok.json`,
    );
    const result = await runEndpoint({
        unit: await testSealedUnit("appfigures#products/{id}"),
        input: { pathParams: { id: "40749212101" } },
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });
    const out = result.output as Record<string, unknown>;
    assertEquals(out.developer, "Duolingo");
});

Deno.test("appfigures#reports/ratings and #reports/estimates settle 1 call on success", async () => {
    const ratingsFixture = await loadFixture(
        `${HERE}fixtures/synthetic-ratings-ok.json`,
    );
    const ratings = await runEndpoint({
        unit: await testSealedUnit("appfigures#reports/ratings"),
        input: {
            queryParams: {
                products: "40749212101",
                start_date: "2025-10-01",
                end_date: "2025-10-31",
                group_by: "product",
            },
        },
        mode: "replay",
        fixture: ratingsFixture,
    });
    assertEquals(ratings.httpStatus, 200);
    assertEquals(ratings.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });

    const estimatesFixture = await loadFixture(
        `${HERE}fixtures/synthetic-estimates-ok.json`,
    );
    const estimates = await runEndpoint({
        unit: await testSealedUnit("appfigures#reports/estimates"),
        input: {
            queryParams: {
                products: "40749212101",
                start_date: "2025-10-01",
                end_date: "2025-10-31",
                group_by: "product",
            },
        },
        mode: "replay",
        fixture: estimatesFixture,
    });
    assertEquals(estimates.httpStatus, 200);
    assertEquals(estimates.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });
});

Deno.test("appfigures: sends Bearer PAT header and digests 420 rate-limit errors at zero cost", async () => {
    let authHeader: string | null = null;
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "af_pat_secret" }),
            fetch: (input, init) => {
                const req = new Request(input, init);
                authHeader = req.headers.get("authorization");
                return Promise.resolve(
                    Response.json({ id: 40749212101, name: "Duolingo" }),
                );
            },
        }),
    });
    const loaded = await engine.load(
        await testSealedUnit("appfigures#products/{id}"),
    );
    const res = await loaded.run({ pathParams: { id: "40749212101" } });
    assertEquals(res.httpStatus, 200);
    assertEquals(authHeader, "Bearer af_pat_secret");

    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-rate-limit.json`,
    );
    const err = await runEndpoint({
        unit: await testSealedUnit("appfigures#products/search/{term}"),
        input: { pathParams: { term: "duolingo" } },
        mode: "replay",
        fixture,
    });
    assertEquals(err.isProviderError, true);
    assertEquals(err.httpStatus, 420);
    assertEquals(err.usage, { credits: {}, evidence: {} });
    const out = err.output as Record<string, unknown>;
    assertEquals(
        out.message,
        "Chill Out!: used 1000 of 1000 daily requests",
    );
});

Deno.test("appfigures: estimates and rejects invalid product IDs / date formats", async () => {
    assertEquals(
        await estimateFor("appfigures#products/{id}", {
            pathParams: { id: "40749212101" },
        }),
        { credits: { default: 1 }, evidence: { CALL: 1 } },
    );
    await assertRejects(
        () =>
            estimateFor("appfigures#products/{id}", {
                pathParams: { id: "not-a-number" },
            }),
        Error,
        "INVALID_INPUT",
    );
    await assertRejects(
        () =>
            estimateFor("appfigures#reports/estimates", {
                queryParams: {
                    products: "40749212101",
                    start_date: "2025/10/01",
                },
            }),
        Error,
        "INVALID_INPUT",
    );
});

Deno.test({
    name: "appfigures#products/search/{term} live: searches duolingo",
    ignore: liveSkip("appfigures"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit("appfigures#products/search/{term}"),
            input: {
                pathParams: { term: "duolingo" },
                queryParams: { count: 3 },
            },
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
        assert(Array.isArray(result.output));
    },
});

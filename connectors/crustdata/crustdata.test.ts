import { assert, assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import type { Json } from "@shared/core";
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
        queryParams?: Record<string, string | boolean>;
        body?: Json;
    },
) {
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "cd_test_token" }),
            fetch: () => Promise.reject(new Error("estimate must not do IO")),
        }),
    });
    const loaded = await engine.load(await testSealedUnit(id));
    return loaded.estimate(input);
}

Deno.test("crustdata: bundle contains all 14 v2 company, person, job, social post, autocomplete, and live web endpoints", async () => {
    const bundle = await testBundle();
    const ids = Object.keys(bundle.endpoints)
        .filter((id) => id.startsWith("crustdata#"))
        .sort();
    assertEquals(ids, [
        "crustdata#company/enrich",
        "crustdata#company/identify",
        "crustdata#company/search",
        "crustdata#company/search/autocomplete",
        "crustdata#job/search",
        "crustdata#job/search/autocomplete",
        "crustdata#person/contact/enrich",
        "crustdata#person/enrich",
        "crustdata#person/identify",
        "crustdata#person/search",
        "crustdata#person/search/autocomplete",
        "crustdata#social_post/search",
        "crustdata#web/enrich/live",
        "crustdata#web/search/live",
    ]);
});

Deno.test("crustdata#company/enrich: settles from x-credits-used header (base and premium fields)", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-company-enrich-ok.json`,
    );
    const base = await runEndpoint({
        unit: await testSealedUnit("crustdata#company/enrich"),
        input: { body: { domains: ["stripe.com"] } },
        mode: "replay",
        fixture,
    });
    assertEquals(base.httpStatus, 200);
    assertEquals(base.usage, {
        credits: { default: 2 },
        evidence: { CREDIT: 2 },
    });

    const premiumFixture = await loadFixture(
        `${HERE}fixtures/synthetic-company-enrich-realtime-ok.json`,
    );
    const premium = await runEndpoint({
        unit: await testSealedUnit("crustdata#company/enrich"),
        input: {
            body: {
                domains: ["stripe.com"],
                fields: ["basic_info", "technographics"],
            },
        },
        mode: "replay",
        fixture: premiumFixture,
    });
    assertEquals(premium.httpStatus, 200);
    assertEquals(premium.usage, {
        credits: { default: 4 },
        evidence: { CREDIT: 4 },
    });
});

Deno.test("crustdata#company/search: settles from x-credits-used header", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-company-search-ok.json`,
    );
    const result = await runEndpoint({
        unit: await testSealedUnit("crustdata#company/search"),
        input: {
            body: {
                search: { query: "AI developer tools" },
                limit: 10,
            },
        },
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage, {
        credits: { default: 0.06 },
        evidence: { CREDIT: 6 },
    });
});

Deno.test("crustdata#person/enrich and #person/search settle from x-credits-used header", async () => {
    const enrichFixture = await loadFixture(
        `${HERE}fixtures/synthetic-person-enrich-ok.json`,
    );
    const enriched = await runEndpoint({
        unit: await testSealedUnit("crustdata#person/enrich"),
        input: {
            body: {
                professional_network_profile_urls: [
                    "https://www.linkedin.com/in/alex-example/",
                ],
            },
        },
        mode: "replay",
        fixture: enrichFixture,
    });
    assertEquals(enriched.httpStatus, 200);
    assertEquals(enriched.usage, {
        credits: { default: 1 },
        evidence: { CREDIT: 1 },
    });

    const searchFixture = await loadFixture(
        `${HERE}fixtures/synthetic-person-search-ok.json`,
    );
    const searched = await runEndpoint({
        unit: await testSealedUnit("crustdata#person/search"),
        input: {
            body: {
                search: { query: "AI infrastructure investor San Francisco" },
                limit: 10,
            },
        },
        mode: "replay",
        fixture: searchFixture,
    });
    assertEquals(searched.httpStatus, 200);
    assertEquals(searched.usage, {
        credits: { default: 0.46 },
        evidence: { CREDIT: 46 },
    });
});

Deno.test("crustdata: sends Authorization Bearer + x-api-version header and digests 401 at zero cost", async () => {
    let authHeader: string | null = null;
    let versionHeader: string | null = null;
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "cd_secret_tok" }),
            fetch: (input, init) => {
                const req = new Request(input, init);
                authHeader = req.headers.get("authorization");
                versionHeader = req.headers.get("x-api-version");
                return Promise.resolve(
                    Response.json(
                        {
                            error: {
                                type: "authentication_error",
                                message: "Invalid token.",
                                metadata: [],
                            },
                        },
                        { status: 401 },
                    ),
                );
            },
        }),
    });
    const loaded = await engine.load(
        await testSealedUnit("crustdata#company/enrich"),
    );
    const res = await loaded.run({
        body: { domains: ["stripe.com"] },
    });
    assertEquals(authHeader, "Bearer cd_secret_tok");
    assertEquals(versionHeader, "2025-11-01");
    assertEquals(res.isProviderError, true);
    assertEquals(res.httpStatus, 401);
    assertEquals(res.usage, { credits: {}, evidence: {} });
    const out = res.output as Record<string, unknown>;
    assertEquals(out.message, "Invalid token.");

    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-auth-error.json`,
    );
    const replayed = await runEndpoint({
        unit: await testSealedUnit("crustdata#company/enrich"),
        input: { body: { domains: ["stripe.com"] } },
        mode: "replay",
        fixture,
    });
    assertEquals(replayed.isProviderError, true);
    assertEquals(replayed.usage, { credits: {}, evidence: {} });
});

Deno.test("crustdata: estimates scale with identifier count and limit", async () => {
    assertEquals(
        await estimateFor("crustdata#company/enrich", {
            body: { domains: ["stripe.com", "figma.com"] },
        }),
        { credits: { default: 4 }, evidence: { CREDIT: 4 } },
    );
    assertEquals(
        await estimateFor("crustdata#person/enrich", {
            body: {
                professional_network_profile_urls: [
                    "https://www.linkedin.com/in/a",
                    "https://www.linkedin.com/in/b",
                ],
            },
        }),
        { credits: { default: 2 }, evidence: { CREDIT: 2 } },
    );
    assertEquals(
        await estimateFor("crustdata#company/search", {
            body: {
                search: { query: "AI developer tools" },
            },
        }),
        { credits: { default: 0.3 }, evidence: { CREDIT: 30 } },
    );
    assertEquals(
        await estimateFor("crustdata#person/search", {
            body: {
                search: { query: "CTO" },
                limit: 20,
            },
        }),
        { credits: { default: 0.6 }, evidence: { CREDIT: 60 } },
    );
    await assertRejects(
        () =>
            estimateFor("crustdata#company/search", {
                body: { search: { query: "AI" }, limit: 0 },
            }),
        Error,
        "INVALID_INPUT",
    );
});

Deno.test({
    name: "crustdata#company/enrich live: enriches notion.so",
    ignore: liveSkip("crustdata"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit("crustdata#company/enrich"),
            input: { body: { domains: ["notion.so"] } },
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
        assert(Array.isArray(result.output) && result.output.length > 0);
    },
});

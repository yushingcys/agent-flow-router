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

Deno.test("crustdata: bundle contains company and person enrich/search endpoints", async () => {
    const bundle = await testBundle();
    const ids = Object.keys(bundle.endpoints)
        .filter((id) => id.startsWith("crustdata#"))
        .sort();
    assertEquals(ids, [
        "crustdata#screener/company",
        "crustdata#screener/companydb/search",
        "crustdata#screener/person/enrich",
        "crustdata#screener/persondb/search",
    ]);
});

Deno.test("crustdata#screener/company: settles 1 credit cached and 5 credits realtime", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-company-enrich-ok.json`,
    );
    const cached = await runEndpoint({
        unit: await testSealedUnit("crustdata#screener/company"),
        input: { queryParams: { company_domain: "stripe.com" } },
        mode: "replay",
        fixture,
    });
    assertEquals(cached.httpStatus, 200);
    assertEquals(cached.usage, {
        credits: { default: 1 },
        evidence: { CREDIT: 1 },
    });

    const realtimeFixture = await loadFixture(
        `${HERE}fixtures/synthetic-company-enrich-realtime-ok.json`,
    );
    const realtime = await runEndpoint({
        unit: await testSealedUnit("crustdata#screener/company"),
        input: {
            queryParams: {
                company_domain: "stripe.com",
                enrich_realtime: true,
            },
        },
        mode: "replay",
        fixture: realtimeFixture,
    });
    assertEquals(realtime.httpStatus, 200);
    assertEquals(realtime.usage, {
        credits: { default: 5 },
        evidence: { CREDIT: 5 },
    });
});

Deno.test("crustdata#screener/companydb/search: settles 0.03 credits per returned company", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-company-search-ok.json`,
    );
    const result = await runEndpoint({
        unit: await testSealedUnit("crustdata#screener/companydb/search"),
        input: {
            body: {
                filters: { filter_type: "headcount", type: ">=", value: 50 },
                limit: 10,
            },
        },
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage, {
        credits: { default: 0.06 },
        evidence: { RESULT: 2 },
    });
});

Deno.test("crustdata#screener/person/enrich and #screener/persondb/search settle expected credits", async () => {
    const enrichFixture = await loadFixture(
        `${HERE}fixtures/synthetic-person-enrich-ok.json`,
    );
    const enriched = await runEndpoint({
        unit: await testSealedUnit("crustdata#screener/person/enrich"),
        input: {
            queryParams: {
                linkedin_profile_url:
                    "https://www.linkedin.com/in/alex-example/",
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
        unit: await testSealedUnit("crustdata#screener/persondb/search"),
        input: {
            body: {
                filters: {
                    filter_type: "current_employers.title",
                    type: "(.)",
                    value: "CTO",
                },
                limit: 10,
            },
        },
        mode: "replay",
        fixture: searchFixture,
    });
    assertEquals(searched.httpStatus, 200);
    assertEquals(searched.usage, {
        credits: { default: 0.06 },
        evidence: { RESULT: 2 },
    });
});

Deno.test("crustdata: sends Authorization Token header and digests 401 at zero cost", async () => {
    let authHeader: string | null = null;
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "cd_secret_tok" }),
            fetch: (input, init) => {
                const req = new Request(input, init);
                authHeader = req.headers.get("authorization");
                return Promise.resolve(
                    Response.json({ detail: "Invalid token." }, {
                        status: 401,
                    }),
                );
            },
        }),
    });
    const loaded = await engine.load(
        await testSealedUnit("crustdata#screener/company"),
    );
    const res = await loaded.run({
        queryParams: { company_domain: "stripe.com" },
    });
    assertEquals(authHeader, "Token cd_secret_tok");
    assertEquals(res.isProviderError, true);
    assertEquals(res.httpStatus, 401);
    assertEquals(res.usage, { credits: {}, evidence: {} });
    const out = res.output as Record<string, unknown>;
    assertEquals(out.message, "Invalid token.");

    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-auth-error.json`,
    );
    const replayed = await runEndpoint({
        unit: await testSealedUnit("crustdata#screener/company"),
        input: { queryParams: { company_domain: "stripe.com" } },
        mode: "replay",
        fixture,
    });
    assertEquals(replayed.isProviderError, true);
    assertEquals(replayed.usage, { credits: {}, evidence: {} });
});

Deno.test("crustdata: estimates scale with comma-separated identifiers, realtime flag, and default limit", async () => {
    assertEquals(
        await estimateFor("crustdata#screener/company", {
            queryParams: { company_domain: "stripe.com,figma.com" },
        }),
        { credits: { default: 2 }, evidence: { CREDIT: 2 } },
    );
    assertEquals(
        await estimateFor("crustdata#screener/company", {
            queryParams: {
                company_domain: "stripe.com,figma.com",
                enrich_realtime: true,
            },
        }),
        { credits: { default: 10 }, evidence: { CREDIT: 10 } },
    );
    assertEquals(
        await estimateFor("crustdata#screener/companydb/search", {
            body: {
                filters: { filter_type: "headcount", type: ">=", value: 50 },
            },
        }),
        { credits: { default: 0.75 }, evidence: { RESULT: 25 } },
    );
    assertEquals(
        await estimateFor("crustdata#screener/persondb/search", {
            body: {
                filters: {
                    filter_type: "current_employers.title",
                    type: "(.)",
                    value: "CEO",
                },
                limit: 10,
            },
        }),
        { credits: { default: 0.3 }, evidence: { RESULT: 10 } },
    );
    await assertRejects(
        () =>
            estimateFor("crustdata#screener/companydb/search", {
                body: { filters: {}, limit: 0 },
            }),
        Error,
        "INVALID_INPUT",
    );
});

Deno.test({
    name: "crustdata#screener/company live: enriches stripe.com",
    ignore: liveSkip("crustdata"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit("crustdata#screener/company"),
            input: { queryParams: { company_domain: "stripe.com" } },
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
        assert(Array.isArray(result.output) && result.output.length > 0);
    },
});

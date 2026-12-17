import { assert, assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import {
    liveSkip,
    loadFixture,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";
import type { Json } from "@shared/core";
import { directTransport, Engine } from "@agent-flow/connector-engine";

const HERE = fromFileUrl(new URL("./", import.meta.url));

async function estimateFor(
    id: string,
    input: { queryParams?: Record<string, Json> },
) {
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "ny_test_key" }),
            fetch: () => Promise.reject(new Error("estimate must not do IO")),
        }),
    });
    const loaded = await engine.load(await testSealedUnit(id));
    return loaded.estimate(input);
}

Deno.test("nymeria: bundle contains expected 3 v4 endpoints", async () => {
    const bundle = await testBundle();
    const ids = Object.keys(bundle.endpoints)
        .filter((id) => id.startsWith("nymeria#"))
        .sort();
    assertEquals(ids, [
        "nymeria#v4/email/verify",
        "nymeria#v4/person/enrich",
        "nymeria#v4/person/search",
    ]);
});

Deno.test("nymeria#v4/person/enrich: settles 1 credit on 200 and 0 credits on 404", async () => {
    const ok = await runEndpoint({
        unit: await testSealedUnit("nymeria#v4/person/enrich"),
        input: {
            queryParams: { profile: "linkedin.com/in/marenoakhollow" },
        },
        mode: "replay",
        fixture: await loadFixture(
            `${HERE}fixtures/synthetic-person-enrich-ok.json`,
        ),
    });
    assertEquals(ok.httpStatus, 200);
    assertEquals(ok.isProviderError, false);
    assertEquals(ok.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });
    const out = ok.output as {
        data: { work_email: string; profiles: unknown[] };
    };
    assertEquals(out.data.work_email, "maren@fernhill.io");
    assert(Array.isArray(out.data.profiles) && out.data.profiles.length === 2);

    const notFound = await runEndpoint({
        unit: await testSealedUnit("nymeria#v4/person/enrich"),
        input: {
            queryParams: { email: "nobody@nowhere.invalid" },
        },
        mode: "replay",
        fixture: await loadFixture(
            `${HERE}fixtures/synthetic-person-enrich-not-found.json`,
        ),
    });
    assertEquals(notFound.httpStatus, 404);
    assertEquals(notFound.isProviderError, true);
    assertEquals(notFound.usage, { credits: {}, evidence: {} });
    const err = notFound.output as Record<string, unknown>;
    assertEquals(err.code, "not_found");
    assertEquals(err.message, "No matching person was found.");
});

Deno.test("nymeria#v4/person/search: bills 1 credit per returned person and 0 on empty results", async () => {
    const found = await runEndpoint({
        unit: await testSealedUnit("nymeria#v4/person/search"),
        input: {
            queryParams: {
                title: ["head of talent", "head of people"],
                country: "united states",
                limit: 2,
            },
        },
        mode: "replay",
        fixture: await loadFixture(
            `${HERE}fixtures/synthetic-person-search-ok.json`,
        ),
    });
    assertEquals(found.httpStatus, 200);
    assertEquals(found.isProviderError, false);
    assertEquals(found.usage, {
        credits: { default: 2 },
        evidence: { RESULT: 2 },
    });

    const empty = await runEndpoint({
        unit: await testSealedUnit("nymeria#v4/person/search"),
        input: {
            queryParams: { company: "nonexistent-org-xyz" },
        },
        mode: "replay",
        fixture: await loadFixture(
            `${HERE}fixtures/synthetic-person-search-empty.json`,
        ),
    });
    assertEquals(empty.httpStatus, 200);
    assertEquals(empty.isProviderError, false);
    assertEquals(empty.usage, {
        credits: {},
        evidence: { RESULT: 0 },
    });
});

Deno.test("nymeria#v4/email/verify: verifies email and settles 1 credit", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("nymeria#v4/email/verify"),
        input: { queryParams: { email: "maren@fernhill.io" } },
        mode: "replay",
        fixture: await loadFixture(
            `${HERE}fixtures/synthetic-email-verify-ok.json`,
        ),
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.isProviderError, false);
    assertEquals(result.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });
    const out = result.output as { data: { result: string } };
    assertEquals(out.data.result, "valid");
});

Deno.test("nymeria: sends X-API-Key header, repeats list query keys, and handles 402 at zero cost", async () => {
    let apiKeyHeader: string | null = null;
    let seenUrl = "";
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "ny_test_key" }),
            fetch: (input, init) => {
                const req = new Request(input, init);
                apiKeyHeader = req.headers.get("x-api-key");
                seenUrl = req.url;
                return Promise.resolve(
                    Response.json(
                        {
                            status: 402,
                            error: {
                                type: "account_error",
                                message:
                                    "Your plan has run out of credit or has expired.",
                            },
                        },
                        { status: 402 },
                    ),
                );
            },
        }),
    });
    const loaded = await engine.load(
        await testSealedUnit("nymeria#v4/person/search"),
    );
    const res = await loaded.run({
        queryParams: {
            title: ["cto", "vp engineering"],
            country: "united states",
            limit: 5,
        },
    });
    assertEquals(apiKeyHeader, "ny_test_key");
    const parsed = new URL(seenUrl);
    assertEquals(parsed.pathname, "/api/v4/person/search");
    assertEquals(parsed.searchParams.getAll("title"), [
        "cto",
        "vp engineering",
    ]);
    assertEquals(parsed.searchParams.get("limit"), "5");
    assertEquals(res.isProviderError, true);
    assertEquals(res.httpStatus, 402);
    assertEquals(res.usage, { credits: {}, evidence: {} });
    const out = res.output as Record<string, unknown>;
    assertEquals(out.code, "account_error");
    assertEquals(
        out.message,
        "Your plan has run out of credit or has expired.",
    );

    const replayed = await runEndpoint({
        unit: await testSealedUnit("nymeria#v4/person/enrich"),
        input: { queryParams: { profile: "linkedin.com/in/marenoakhollow" } },
        mode: "replay",
        fixture: await loadFixture(
            `${HERE}fixtures/synthetic-out-of-credits.json`,
        ),
    });
    assertEquals(replayed.isProviderError, true);
    assertEquals(replayed.httpStatus, 402);
    assertEquals(replayed.usage, { credits: {}, evidence: {} });
});

Deno.test("nymeria: estimates default limit=10 on search and rejects invalid input", async () => {
    assertEquals(
        await estimateFor("nymeria#v4/person/enrich", {
            queryParams: { profile: "linkedin.com/in/marenoakhollow" },
        }),
        { credits: { default: 1 }, evidence: { CALL: 1 } },
    );
    assertEquals(
        await estimateFor("nymeria#v4/person/search", {
            queryParams: { company: "fernhill robotics" },
        }),
        { credits: { default: 10 }, evidence: { RESULT: 10 } },
    );
    assertEquals(
        await estimateFor("nymeria#v4/person/search", {
            queryParams: { company: "fernhill robotics", limit: 3 },
        }),
        { credits: { default: 3 }, evidence: { RESULT: 3 } },
    );
    assertEquals(
        await estimateFor("nymeria#v4/email/verify", {
            queryParams: { email: "maren@fernhill.io" },
        }),
        { credits: { default: 1 }, evidence: { CALL: 1 } },
    );
    await assertRejects(
        () =>
            estimateFor("nymeria#v4/email/verify", {
                queryParams: {},
            }),
        Error,
        "INVALID_INPUT",
    );
    await assertRejects(
        () =>
            estimateFor("nymeria#v4/person/search", {
                queryParams: { company: "fernhill", limit: 101 },
            }),
        Error,
        "INVALID_INPUT",
    );
});

Deno.test({
    name: "nymeria#v4/person/enrich live: looks up Nymeria's free test persona",
    ignore: liveSkip("nymeria"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit("nymeria#v4/person/enrich"),
            input: {
                queryParams: { profile: "linkedin.com/in/marenoakhollow" },
            },
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
    },
});

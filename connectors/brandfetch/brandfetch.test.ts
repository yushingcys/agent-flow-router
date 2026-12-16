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
        queryParams?: Record<string, string>;
    },
) {
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "bf_test_key" }),
            fetch: () => Promise.reject(new Error("estimate must not do IO")),
        }),
    });
    const loaded = await engine.load(await testSealedUnit(id));
    return loaded.estimate(input);
}

Deno.test("brandfetch: bundle contains expected brand lookup and search endpoints", async () => {
    const bundle = await testBundle();
    const ids = Object.keys(bundle.endpoints)
        .filter((id) => id.startsWith("brandfetch#"))
        .sort();
    assertEquals(ids, [
        "brandfetch#v2/brands/ticker/{ticker}",
        "brandfetch#v2/brands/{domain}",
        "brandfetch#v2/search/{name}",
    ]);
});

Deno.test("brandfetch#v2/brands/{domain}: returns brand kit and settles 1 credit", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-brand-ok.json`,
    );
    const result = await runEndpoint({
        unit: await testSealedUnit("brandfetch#v2/brands/{domain}"),
        input: { pathParams: { domain: "stripe.com" } },
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.isProviderError, false);
    assertEquals(result.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });
    const out = result.output as Record<string, unknown>;
    assertEquals(out.domain, "stripe.com");
    assert(Array.isArray(out.logos) && out.logos.length > 0);
    assert(Array.isArray(out.colors) && out.colors.length > 0);
    assert(Array.isArray(out.fonts) && out.fonts.length > 0);
});

Deno.test("brandfetch#v2/brands/ticker/{ticker}: returns brand kit and settles 1 credit", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-ticker-ok.json`,
    );
    const result = await runEndpoint({
        unit: await testSealedUnit("brandfetch#v2/brands/ticker/{ticker}"),
        input: { pathParams: { ticker: "AAPL" } },
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.isProviderError, false);
    assertEquals(result.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });
});

Deno.test("brandfetch#v2/search/{name}: returns matches and settles free", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-search-ok.json`,
    );
    const result = await runEndpoint({
        unit: await testSealedUnit("brandfetch#v2/search/{name}"),
        input: { pathParams: { name: "stripe" } },
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.isProviderError, false);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    assert(Array.isArray(result.output) && result.output.length === 1);
});

Deno.test("brandfetch: sends Bearer auth header on wire and digests 401 errors at zero cost", async () => {
    let authHeader: string | null = null;
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "bf_test_key" }),
            fetch: (input, init) => {
                const req = new Request(input, init);
                authHeader = req.headers.get("authorization");
                return Promise.resolve(
                    Response.json(
                        {
                            message:
                                "Unauthorized. Please provide a valid authorization header",
                            error: "authorization_required",
                        },
                        { status: 401 },
                    ),
                );
            },
        }),
    });
    const loaded = await engine.load(
        await testSealedUnit("brandfetch#v2/brands/{domain}"),
    );
    const res = await loaded.run({ pathParams: { domain: "stripe.com" } });
    assertEquals(authHeader, "Bearer bf_test_key");
    assertEquals(res.isProviderError, true);
    assertEquals(res.httpStatus, 401);
    assertEquals(res.usage, { credits: {}, evidence: {} });
    const out = res.output as Record<string, unknown>;
    assertEquals(out.code, "authorization_required");
    assertEquals(
        out.message,
        "Unauthorized. Please provide a valid authorization header",
    );

    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-brand-error.json`,
    );
    const replayed = await runEndpoint({
        unit: await testSealedUnit("brandfetch#v2/brands/{domain}"),
        input: { pathParams: { domain: "stripe.com" } },
        mode: "replay",
        fixture,
    });
    assertEquals(replayed.isProviderError, true);
    assertEquals(replayed.usage, { credits: {}, evidence: {} });
});

Deno.test("brandfetch: estimates match per-call and free models and reject invalid input", async () => {
    assertEquals(
        await estimateFor("brandfetch#v2/brands/{domain}", {
            pathParams: { domain: "stripe.com" },
        }),
        { credits: { default: 1 }, evidence: { CALL: 1 } },
    );
    assertEquals(
        await estimateFor("brandfetch#v2/search/{name}", {
            pathParams: { name: "stripe" },
        }),
        { credits: {}, evidence: {} },
    );
    await assertRejects(
        () =>
            estimateFor("brandfetch#v2/brands/{domain}", {
                pathParams: { domain: "" },
            }),
        Error,
        "INVALID_INPUT",
    );
});

Deno.test({
    name: "brandfetch#v2/brands/{domain} live: fetches stripe.com brand kit",
    ignore: liveSkip("brandfetch"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit("brandfetch#v2/brands/{domain}"),
            input: { pathParams: { domain: "stripe.com" } },
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
        const out = result.output as Record<string, unknown>;
        assertEquals(out.domain, "stripe.com");
    },
});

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
    queryParams: Record<string, string | number>,
) {
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "fmp_test_key" }),
            fetch: () => Promise.reject(new Error("estimate must not do IO")),
        }),
    });
    const loaded = await engine.load(await testSealedUnit(id));
    return loaded.estimate({ queryParams });
}

Deno.test("fmp: bundle contains profile, income-statement, ratios, and earning-call-transcript", async () => {
    const bundle = await testBundle();
    const ids = Object.keys(bundle.endpoints)
        .filter((id) => id.startsWith("fmp#"))
        .sort();
    assertEquals(ids, [
        "fmp#earning-call-transcript",
        "fmp#income-statement",
        "fmp#profile",
        "fmp#ratios",
    ]);
});

Deno.test("fmp#profile: returns profile array and settles 1 call", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-profile-ok.json`,
    );
    const result = await runEndpoint({
        unit: await testSealedUnit("fmp#profile"),
        input: { queryParams: { symbol: "AAPL" } },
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
    assertEquals(out[0].symbol, "AAPL");
});

Deno.test("fmp#income-statement: returns statements and settles 1 call", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-income-statement-ok.json`,
    );
    const result = await runEndpoint({
        unit: await testSealedUnit("fmp#income-statement"),
        input: { queryParams: { symbol: "AAPL", period: "annual", limit: 5 } },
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
    assertEquals(out[0].revenue, 416000000000);
});

Deno.test("fmp#ratios: returns financial ratios and settles 1 call", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-ratios-ok.json`,
    );
    const result = await runEndpoint({
        unit: await testSealedUnit("fmp#ratios"),
        input: { queryParams: { symbol: "AAPL", limit: 5 } },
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

Deno.test("fmp#earning-call-transcript: returns transcript and handles 402 plan-gated errors cleanly", async () => {
    const okFixture = await loadFixture(
        `${HERE}fixtures/synthetic-transcript-ok.json`,
    );
    const ok = await runEndpoint({
        unit: await testSealedUnit("fmp#earning-call-transcript"),
        input: { queryParams: { symbol: "AAPL", year: 2025, quarter: 3 } },
        mode: "replay",
        fixture: okFixture,
    });
    assertEquals(ok.httpStatus, 200);
    assertEquals(ok.usage, { credits: { default: 1 }, evidence: { CALL: 1 } });

    const gatedFixture = await loadFixture(
        `${HERE}fixtures/synthetic-plan-gated.json`,
    );
    const gated = await runEndpoint({
        unit: await testSealedUnit("fmp#earning-call-transcript"),
        input: { queryParams: { symbol: "AAPL", year: 2025, quarter: 3 } },
        mode: "replay",
        fixture: gatedFixture,
    });
    assertEquals(gated.isProviderError, true);
    assertEquals(gated.httpStatus, 402);
    assertEquals(gated.usage, { credits: {}, evidence: {} });
    const out = gated.output as Record<string, unknown>;
    assert(
        typeof out.message === "string" &&
            out.message.includes("Ultimate subscription"),
    );
});

Deno.test("fmp: injects apikey query parameter on wire and validates inputs", async () => {
    let seenUrl = "";
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "fmp_secret_123" }),
            fetch: (input) => {
                seenUrl = typeof input === "string"
                    ? input
                    : input instanceof URL
                    ? input.href
                    : input.url;
                return Promise.resolve(
                    Response.json([{ symbol: "AAPL", price: 229.5 }]),
                );
            },
        }),
    });
    const loaded = await engine.load(await testSealedUnit("fmp#profile"));
    const res = await loaded.run({ queryParams: { symbol: "AAPL" } });
    assertEquals(res.httpStatus, 200);
    const parsed = new URL(seenUrl);
    assertEquals(parsed.pathname, "/stable/profile");
    assertEquals(parsed.searchParams.get("symbol"), "AAPL");
    assertEquals(parsed.searchParams.get("apikey"), "fmp_secret_123");

    assertEquals(
        await estimateFor("fmp#profile", { symbol: "AAPL" }),
        { credits: { default: 1 }, evidence: { CALL: 1 } },
    );
    await assertRejects(
        () =>
            estimateFor("fmp#earning-call-transcript", {
                symbol: "AAPL",
                year: 2025,
                quarter: 5,
            }),
        Error,
        "INVALID_INPUT",
    );
});

Deno.test({
    name: "fmp#profile live: fetches AAPL company profile",
    ignore: liveSkip("fmp"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit("fmp#profile"),
            input: { queryParams: { symbol: "AAPL" } },
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
        assert(Array.isArray(result.output) && result.output.length > 0);
    },
});

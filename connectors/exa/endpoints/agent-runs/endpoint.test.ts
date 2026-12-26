import { assert, assertAlmostEquals, assertEquals } from "@std/assert";
import { fromFileUrl } from "@std/path";
import {
    estimateEndpoint,
    liveSkip,
    loadFixture,
    runEndpoint,
    testSealedUnit,
} from "@shared/testing";

const ID = "exa#agent/runs";
const fixturesDir = fromFileUrl(new URL("./fixtures/", import.meta.url));

Deno.test(`${ID} estimates reflect fixed-effort tiers and auto/ultra budgets`, async () => {
    const unit = await testSealedUnit(ID);
    const minimal = await estimateEndpoint(unit, {
        body: { query: "find 2 companies", effort: "minimal" },
    });
    assertAlmostEquals(minimal.credits.default, 0.012, 1e-9);
    assertEquals(minimal.evidence, { CREDIT: 12 });

    const low = await estimateEndpoint(unit, {
        body: { query: "find 2 companies", effort: "low" },
    });
    assertAlmostEquals(low.credits.default, 0.025, 1e-9);

    const autoDefault = await estimateEndpoint(unit, {
        body: { query: "find 2 companies" },
    });
    assertAlmostEquals(autoDefault.credits.default, 5, 1e-9);

    const autoCapped = await estimateEndpoint(unit, {
        body: {
            query: "find 2 companies",
            budget: { maxCostDollars: 1.5 },
        },
    });
    assertAlmostEquals(autoCapped.credits.default, 1.5, 1e-9);
});

Deno.test(`${ID} happy (synthetic): polls until completed, settles $0.025, strips costDollars`, async () => {
    const unit = await testSealedUnit(ID);
    const fixture = await loadFixture(`${fixturesDir}synthetic-happy.json`);
    const result = await runEndpoint({
        unit,
        input: {
            body: {
                query: "Find AI startups founded in 2026",
                effort: "low",
            },
        },
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.isProviderError, false);
    assertEquals(result.usage, {
        credits: { default: 0.025 },
        evidence: { CREDIT: 25 },
    });
    const output = result.output as Record<string, unknown>;
    assert(!("costDollars" in output));
    assertEquals(output.status, "completed");
});

Deno.test(`${ID} failed run (synthetic): surfaces synthesized 500 at zero usage`, async () => {
    const unit = await testSealedUnit(ID);
    const fixture = await loadFixture(`${fixturesDir}synthetic-failed.json`);
    const result = await runEndpoint({
        unit,
        input: { body: { query: "will fail", effort: "minimal" } },
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 500);
    assertEquals(result.providerHttpStatus, 200);
    assertEquals(result.isProviderError, true);
    assertEquals(result.usage, { credits: {}, evidence: {} });
});

Deno.test({
    name: `${ID} live (gated on EXA_API_KEY)`,
    ignore: liveSkip("exa"),
    fn: async () => {
        const unit = await testSealedUnit(ID);
        const result = await runEndpoint({
            unit,
            input: {
                body: {
                    query: "What year was Deno 2.0 released?",
                    effort: "minimal",
                },
            },
            mode: "live",
        });
        assertEquals(
            result.isProviderError,
            false,
            JSON.stringify(result.output),
        );
        assert(!("costDollars" in (result.output as Record<string, unknown>)));
    },
});

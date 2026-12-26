import { assert, assertEquals } from "@std/assert";
import { fromFileUrl } from "@std/path";
import {
    estimateEndpoint,
    liveSkip,
    loadFixture,
    runEndpoint,
    testSealedUnit,
} from "@shared/testing";

const ID = "tavily#research";
const fixturesDir = fromFileUrl(new URL("./fixtures/", import.meta.url));

Deno.test(`${ID}: estimates hold 110 credits for mini and 250 for pro/auto`, async () => {
    const unit = await testSealedUnit(ID);
    assertEquals(
        await estimateEndpoint(unit, {
            body: { input: "solid-state batteries", model: "mini" },
        }),
        { credits: { default: 110 }, evidence: { CREDIT: 110 } },
    );
    assertEquals(
        await estimateEndpoint(unit, {
            body: { input: "solid-state batteries", model: "pro" },
        }),
        { credits: { default: 250 }, evidence: { CREDIT: 250 } },
    );
    assertEquals(
        await estimateEndpoint(unit, {
            body: { input: "solid-state batteries" },
        }),
        { credits: { default: 250 }, evidence: { CREDIT: 250 } },
    );
});

Deno.test(`${ID} happy (synthetic): polls 202 -> 200 with include_usage=true, settles actual credits, plucks usage`, async () => {
    const unit = await testSealedUnit(ID);
    const fixture = await loadFixture(`${fixturesDir}synthetic-happy.json`);
    const result = await runEndpoint({
        unit,
        input: {
            body: {
                input:
                    "What are the latest developments in solid-state batteries?",
                model: "mini",
            },
        },
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.isProviderError, false);
    assertEquals(result.usage, {
        credits: { default: 16 },
        evidence: { CREDIT: 16 },
    });
    const output = result.output as Record<string, unknown>;
    assert(!("usage" in output));
    assertEquals(output.status, "completed");
});

Deno.test(`${ID} failed task (synthetic): synthesized 500 digested through provider fromError at zero usage`, async () => {
    const unit = await testSealedUnit(ID);
    const fixture = await loadFixture(`${fixturesDir}synthetic-failed.json`);
    const result = await runEndpoint({
        unit,
        input: { body: { input: "failing task", model: "mini" } },
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 500);
    assertEquals(result.providerHttpStatus, 200);
    assertEquals(result.isProviderError, true);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    assertEquals(
        (result.output as { message: string }).message,
        "Error when executing research task",
    );
});

Deno.test({
    name: `${ID} live (gated on TAVILY_API_KEY)`,
    ignore: liveSkip("tavily"),
    fn: async () => {
        const unit = await testSealedUnit(ID);
        const result = await runEndpoint({
            unit,
            input: {
                body: {
                    input: "What runtime engine powers Deno 2?",
                    model: "mini",
                    output_length: "short",
                },
            },
            mode: "live",
        });
        assertEquals(
            result.isProviderError,
            false,
            JSON.stringify(result.output),
        );
        assert(!("usage" in (result.output as Record<string, unknown>)));
    },
});

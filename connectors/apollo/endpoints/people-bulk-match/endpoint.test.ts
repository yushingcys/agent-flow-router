import { assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import type { Json } from "@shared/core";
import {
    estimateEndpoint,
    liveSkip,
    loadFixture,
    runEndpoint,
    testSealedUnit,
} from "@shared/testing";

const ID = "apollo#people/bulk_match";
const fixturesDir = fromFileUrl(new URL("./fixtures/", import.meta.url));
const INPUT = {
    body: {
        details: [
            {
                first_name: "Jordan",
                last_name: "Blake",
                domain: "example.com",
            },
            {
                first_name: "Riley",
                last_name: "Chen",
                domain: "example.com",
            },
        ],
    },
};

Deno.test(`${ID} happy (synthetic): two matched profiles bill two credits`, async () => {
    const unit = await testSealedUnit(ID);
    const est = await estimateEndpoint(unit, INPUT);
    assertEquals(est, {
        credits: { default: 2 },
        evidence: { RESULT: 2 },
    });

    const fixture = await loadFixture(`${fixturesDir}synthetic-happy.json`);
    const result = await runEndpoint({
        unit,
        input: INPUT,
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.isProviderError, false);
    assertEquals(result.usage, {
        credits: { default: 2 },
        evidence: { RESULT: 2 },
    });
    assertEquals(result.output, fixture.calls[0].res.body);
});

Deno.test(`${ID} partial match (synthetic): null and confidence-none entries without email draw nothing`, async () => {
    const unit = await testSealedUnit(ID);
    const fixture = await loadFixture(
        `${fixturesDir}synthetic-partial-match.json`,
    );
    const result = await runEndpoint({
        unit,
        input: {
            body: {
                details: [
                    { email: "jordan.blake@example.com" },
                    { email: "missing@example.com" },
                    { email: "nobody@example.com" },
                ],
            },
        },
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage, {
        credits: { default: 1 },
        evidence: { RESULT: 1 },
    });
});

Deno.test(`${ID} email at confidence none (synthetic): email credit still bills`, async () => {
    const unit = await testSealedUnit(ID);
    const fixture = await loadFixture(
        `${fixturesDir}synthetic-partial-match.json`,
    );
    const matches = (fixture.calls[0].res.body as {
        matches: Array<Record<string, unknown> | null>;
    }).matches;
    (matches[2] as Record<string, unknown>).email = "nobody@example.com";
    const result = await runEndpoint({
        unit,
        input: {
            body: {
                details: [
                    { email: "jordan.blake@example.com" },
                    { email: "missing@example.com" },
                    { email: "nobody@example.com" },
                ],
            },
        },
        mode: "replay",
        fixture,
    });
    assertEquals(result.usage, {
        credits: { default: 2 },
        evidence: { RESULT: 2 },
    });
});

Deno.test(`${ID} provider error (synthetic 403): zero usage`, async () => {
    const unit = await testSealedUnit(ID);
    const fixture = await loadFixture(
        `${fixturesDir}synthetic-provider-error.json`,
    );
    const result = await runEndpoint({
        unit,
        input: INPUT,
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 403);
    assertEquals(result.isProviderError, true);
    assertEquals(result.usage, { credits: {}, evidence: {} });
});

Deno.test(`${ID}: schema requires 1..10 identifier entries and blocks async phone/waterfall channels`, async () => {
    const unit = await testSealedUnit(ID);
    const fixture = await loadFixture(`${fixturesDir}synthetic-happy.json`);
    const run = (body: Record<string, unknown>) =>
        runEndpoint({
            unit,
            input: { body: body as Record<string, Json> },
            mode: "replay",
            fixture,
        });
    for (
        const bad of [
            {},
            { details: [] },
            { details: [{}] },
            {
                details: Array.from(
                    { length: 11 },
                    (_, i) => ({ email: `p${i}@example.com` }),
                ),
            },
            { ...INPUT.body, reveal_phone_number: true },
            { ...INPUT.body, poll_only: true },
            { ...INPUT.body, run_waterfall_email: true },
            { ...INPUT.body, run_waterfall_phone: true },
            { ...INPUT.body, webhook_url: "https://example.com/hook" },
            { details: [{ hashed_email: "not-a-hash" }] },
            { details: [{ linkedin_url: "linkedin.com/in/jordan-blake" }] },
        ]
    ) {
        await assertRejects(() => run(bad), Error, "INVALID_INPUT");
    }
});

Deno.test({
    name: `${ID} live (gated on APOLLO_API_KEY)`,
    ignore: liveSkip("apollo"),
    fn: async () => {
        const unit = await testSealedUnit(ID);
        const result = await runEndpoint({
            unit,
            input: {
                body: {
                    details: [{ name: "Tim Zheng", domain: "apollo.io" }],
                },
            },
            mode: "live",
        });
        assertEquals(
            result.isProviderError,
            false,
            JSON.stringify(result.output),
        );
        assertEquals(Object.keys(result.usage.evidence), ["RESULT"]);
    },
});

import { assertAlmostEquals, assertEquals } from "@std/assert";
import { fromFileUrl } from "@std/path";
import {
    estimateEndpoint,
    liveSkip,
    loadFixture,
    runEndpoint,
    testSealedUnit,
} from "@shared/testing";

const ID = "crustdata#social_post/search";
const fixturesDir = fromFileUrl(new URL("./fixtures/", import.meta.url));
const FILTERS = {
    op: "and",
    conditions: [{ field: "text", type: "[.]", value: "billing API" }],
};

Deno.test(`${ID} happy (synthetic): 0.5 credits per post, limit 0 estimates free`, async () => {
    const unit = await testSealedUnit(ID);
    const est = await estimateEndpoint(unit, {
        body: { filters: FILTERS, limit: 4 },
    });
    assertAlmostEquals(est.credits.default, 2, 1e-9);
    assertEquals(est.evidence, { CREDIT: 200 });

    const estZero = await estimateEndpoint(unit, {
        body: { filters: FILTERS, limit: 0 },
    });
    assertEquals(estZero, { credits: {}, evidence: { CREDIT: 0 } });

    const fixture = await loadFixture(`${fixturesDir}synthetic-happy.json`);
    const result = await runEndpoint({
        unit,
        input: { body: { filters: FILTERS, limit: 2 } },
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage, {
        credits: { default: 1 },
        evidence: { CREDIT: 100 },
    });
});

Deno.test({
    name: `${ID} live (gated on CRUSTDATA_API_KEY)`,
    ignore: liveSkip("crustdata"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit(ID),
            input: { body: { filters: FILTERS, limit: 1 } },
            mode: "live",
        });
        assertEquals(typeof result.httpStatus, "number");
    },
});

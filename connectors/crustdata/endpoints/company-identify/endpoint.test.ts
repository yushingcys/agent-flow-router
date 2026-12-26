import { assertAlmostEquals, assertEquals } from "@std/assert";
import { fromFileUrl } from "@std/path";
import {
    estimateEndpoint,
    liveSkip,
    loadFixture,
    runEndpoint,
    testSealedUnit,
} from "@shared/testing";

const ID = "crustdata#company/identify";
const fixturesDir = fromFileUrl(new URL("./fixtures/", import.meta.url));

Deno.test(`${ID} happy (synthetic): 0.2 credits per matched company identifier`, async () => {
    const unit = await testSealedUnit(ID);
    const est = await estimateEndpoint(unit, {
        body: { domains: ["stripe.com", "notion.so"] },
    });
    assertAlmostEquals(est.credits.default, 0.4, 1e-9);
    assertEquals(est.evidence, { CREDIT: 40 });

    const fixture = await loadFixture(`${fixturesDir}synthetic-happy.json`);
    const result = await runEndpoint({
        unit,
        input: { body: { domains: ["stripe.com"] } },
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage, {
        credits: { default: 0.2 },
        evidence: { CREDIT: 20 },
    });
});

Deno.test({
    name: `${ID} live (gated on CRUSTDATA_API_KEY)`,
    ignore: liveSkip("crustdata"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit(ID),
            input: { body: { domains: ["notion.so"] } },
            mode: "live",
        });
        assertEquals(result.isProviderError, false);
    },
});

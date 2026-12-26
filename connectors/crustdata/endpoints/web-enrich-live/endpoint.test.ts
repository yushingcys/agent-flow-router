import { assertEquals } from "@std/assert";
import { fromFileUrl } from "@std/path";
import {
    estimateEndpoint,
    liveSkip,
    loadFixture,
    runEndpoint,
    testSealedUnit,
} from "@shared/testing";

const ID = "crustdata#web/enrich/live";
const fixturesDir = fromFileUrl(new URL("./fixtures/", import.meta.url));

Deno.test(`${ID} happy (synthetic): failed URLs are free, settles 1 credit`, async () => {
    const unit = await testSealedUnit(ID);
    assertEquals(
        await estimateEndpoint(unit, {
            body: {
                urls: ["https://example.com", "https://example.com/missing"],
            },
        }),
        { credits: { default: 2 }, evidence: { CREDIT: 2 } },
    );

    const fixture = await loadFixture(`${fixturesDir}synthetic-happy.json`);
    const result = await runEndpoint({
        unit,
        input: {
            body: {
                urls: ["https://example.com", "https://example.com/missing"],
            },
        },
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage, {
        credits: { default: 1 },
        evidence: { CREDIT: 1 },
    });
});

Deno.test({
    name: `${ID} live (gated on CRUSTDATA_API_KEY)`,
    ignore: liveSkip("crustdata"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit(ID),
            input: { body: { urls: ["https://example.com"] } },
            mode: "live",
        });
        assertEquals(result.isProviderError, false);
    },
});

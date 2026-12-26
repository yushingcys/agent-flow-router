import { assertEquals } from "@std/assert";
import { fromFileUrl } from "@std/path";
import {
    estimateEndpoint,
    liveSkip,
    loadFixture,
    runEndpoint,
    testSealedUnit,
} from "@shared/testing";

const ID = "crustdata#person/identify";
const fixturesDir = fromFileUrl(new URL("./fixtures/", import.meta.url));

Deno.test(`${ID} happy (synthetic): 1 credit per resolved identifier, 0 for crustdata_person_ids`, async () => {
    const unit = await testSealedUnit(ID);
    assertEquals(
        await estimateEndpoint(unit, {
            body: { emails: ["a@example.com", "b@example.com"] },
        }),
        { credits: { default: 2 }, evidence: { CREDIT: 2 } },
    );
    assertEquals(
        await estimateEndpoint(unit, {
            body: { crustdata_person_ids: [2001] },
        }),
        { credits: {}, evidence: { CREDIT: 0 } },
    );

    const fixture = await loadFixture(`${fixturesDir}synthetic-happy.json`);
    const result = await runEndpoint({
        unit,
        input: { body: { emails: ["user@example.com"] } },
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
            input: {
                body: {
                    professional_network_profile_urls: [
                        "https://www.linkedin.com/in/patrickcollison",
                    ],
                },
            },
            mode: "live",
        });
        assertEquals(result.isProviderError, false);
    },
});

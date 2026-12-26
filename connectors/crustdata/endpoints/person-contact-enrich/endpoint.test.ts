import { assertAlmostEquals, assertEquals } from "@std/assert";
import { fromFileUrl } from "@std/path";
import {
    estimateEndpoint,
    liveSkip,
    loadFixture,
    runEndpoint,
    testSealedUnit,
} from "@shared/testing";

const ID = "crustdata#person/contact/enrich";
const fixturesDir = fromFileUrl(new URL("./fixtures/", import.meta.url));

Deno.test(`${ID} happy (synthetic): estimates by contact fields and settles from x-credits-used`, async () => {
    const unit = await testSealedUnit(ID);
    const estBiz = await estimateEndpoint(unit, {
        body: {
            professional_network_profile_urls: [
                "https://www.linkedin.com/in/alex-example",
            ],
            fields: ["contact.business_emails"],
            verified: true,
        },
    });
    assertAlmostEquals(estBiz.credits.default, 1.5, 1e-9);
    assertEquals(estBiz.evidence, { CREDIT: 150 });

    const estAll = await estimateEndpoint(unit, {
        body: {
            professional_network_profile_urls: [
                "https://www.linkedin.com/in/alex-example",
            ],
            verified: true,
        },
    });
    assertAlmostEquals(estAll.credits.default, 5.5, 1e-9);

    const fixture = await loadFixture(`${fixturesDir}synthetic-happy.json`);
    const result = await runEndpoint({
        unit,
        input: {
            body: {
                professional_network_profile_urls: [
                    "https://www.linkedin.com/in/alex-example",
                ],
                fields: ["contact.business_emails"],
                verified: true,
            },
        },
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage, {
        credits: { default: 1.5 },
        evidence: { CREDIT: 150 },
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
                    fields: ["contact.business_emails"],
                },
            },
            mode: "live",
        });
        assertEquals(typeof result.httpStatus, "number");
    },
});

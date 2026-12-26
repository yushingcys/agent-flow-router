import { assertAlmostEquals, assertEquals } from "@std/assert";
import { fromFileUrl } from "@std/path";
import {
    estimateEndpoint,
    liveSkip,
    loadFixture,
    runEndpoint,
    testSealedUnit,
} from "@shared/testing";

const ID = "crustdata#job/search";
const fixturesDir = fromFileUrl(new URL("./fixtures/", import.meta.url));

Deno.test(`${ID} happy (synthetic): 0.03 credits per job, limit 0 estimates free`, async () => {
    const unit = await testSealedUnit(ID);
    const estDefault = await estimateEndpoint(unit, {
        body: {
            filters: {
                op: "and",
                conditions: [
                    {
                        field: "job_details.title",
                        type: "(.)",
                        value: "engineer",
                    },
                ],
            },
        },
    });
    assertAlmostEquals(estDefault.credits.default, 0.6, 1e-9);
    assertEquals(estDefault.evidence, { CREDIT: 60 });

    const estCountOnly = await estimateEndpoint(unit, {
        body: { limit: 0 },
    });
    assertEquals(estCountOnly, { credits: {}, evidence: { CREDIT: 0 } });

    const fixture = await loadFixture(`${fixturesDir}synthetic-happy.json`);
    const result = await runEndpoint({
        unit,
        input: { body: { limit: 2 } },
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage, {
        credits: { default: 0.06 },
        evidence: { CREDIT: 6 },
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
                    filters: {
                        op: "and",
                        conditions: [
                            {
                                field: "job_details.workplace_type",
                                type: "=",
                                value: "Remote",
                            },
                        ],
                    },
                    limit: 1,
                },
            },
            mode: "live",
        });
        assertEquals(result.isProviderError, false);
    },
});

import { assertEquals } from "@std/assert";
import { fromFileUrl } from "@std/path";
import {
    estimateEndpoint,
    liveSkip,
    loadFixture,
    runEndpoint,
    testSealedUnit,
} from "@shared/testing";

const ID = "crustdata#job/search/autocomplete";
const sharedFixtures = fromFileUrl(
    new URL("../../fixtures/", import.meta.url),
);

Deno.test(`${ID} happy (synthetic): FREE model settles zero credits`, async () => {
    const unit = await testSealedUnit(ID);
    assertEquals(
        await estimateEndpoint(unit, {
            body: { field: "job_details.category", query: "Eng" },
        }),
        { credits: {}, evidence: {} },
    );

    const fixture = await loadFixture(
        `${sharedFixtures}synthetic-autocomplete-ok.json`,
    );
    const result = await runEndpoint({
        unit,
        input: { body: { field: "job_details.category", query: "Eng" } },
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage, { credits: {}, evidence: {} });
});

Deno.test({
    name: `${ID} live (gated on CRUSTDATA_API_KEY)`,
    ignore: liveSkip("crustdata"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit(ID),
            input: {
                body: {
                    field: "job_details.workplace_type",
                    query: "",
                    limit: 5,
                },
            },
            mode: "live",
        });
        assertEquals(result.isProviderError, false);
        assertEquals(result.usage, { credits: {}, evidence: {} });
    },
});

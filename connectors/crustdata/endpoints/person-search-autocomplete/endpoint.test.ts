import { assertEquals } from "@std/assert";
import { fromFileUrl } from "@std/path";
import {
    estimateEndpoint,
    liveSkip,
    loadFixture,
    runEndpoint,
    testSealedUnit,
} from "@shared/testing";

const ID = "crustdata#person/search/autocomplete";
const sharedFixtures = fromFileUrl(
    new URL("../../fixtures/", import.meta.url),
);

Deno.test(`${ID} happy (synthetic): FREE model settles zero credits`, async () => {
    const unit = await testSealedUnit(ID);
    assertEquals(
        await estimateEndpoint(unit, {
            body: { field: "current_employers.title", query: "Founder" },
        }),
        { credits: {}, evidence: {} },
    );

    const fixture = await loadFixture(
        `${sharedFixtures}synthetic-autocomplete-ok.json`,
    );
    const result = await runEndpoint({
        unit,
        input: { body: { field: "current_employers.title", query: "" } },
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
                    field: "skills",
                    query: "TypeScript",
                    limit: 5,
                },
            },
            mode: "live",
        });
        assertEquals(result.isProviderError, false);
        assertEquals(result.usage, { credits: {}, evidence: {} });
    },
});

import { assertEquals } from "@std/assert";
import { fromFileUrl } from "@std/path";
import {
    loadFixture,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";
import type { RunInput } from "@shared/core";

const fixtures = fromFileUrl(new URL("./fixtures/", import.meta.url));
const P = "trustpilot#";

const run = async (id: string, input: RunInput, name: string) =>
    await runEndpoint({
        unit: await testSealedUnit(P + id),
        input,
        mode: "replay",
        fixture: await loadFixture(`${fixtures}synthetic-${name}.json`),
    });

Deno.test("trustpilot: ids over the Data Solutions routes", async () => {
    const urls = Object.values((await testBundle()).endpoints)
        .filter((d) => d.provider === "trustpilot")
        .map((d) => `${d.id} ${d.request.url}`).sort();
    assertEquals(
        urls,
        [
            "business-units",
            "business-units/search",
            "business-units/{businessUnitId}",
            "business-units/{businessUnitId}/reviews",
            "business-units/{businessUnitId}/reviews/latest",
            "categories",
        ].map((path) =>
            `${P}${path} https://datasolutions.trustpilot.com/v1/${path}`
        ).sort(),
    );
});

Deno.test("search and reviews (synthetic): one request each", async () => {
    const search = await run(
        "business-units/search",
        { queryParams: { query: "trustpilot", perPage: 5 } },
        "search",
    );
    assertEquals(search.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });
    const reviews = await run(
        "business-units/{businessUnitId}/reviews",
        {
            pathParams: { businessUnitId: "507f191e810c19729de860ea" },
            queryParams: { startDate: "2026-01-01" },
        },
        "reviews",
    );
    assertEquals(
        (reviews.output as { reviews: unknown[] }).reviews.length,
        1,
    );
});

Deno.test("403 (synthetic): a key without the product is zero-billed", async () => {
    const result = await run("categories", {}, "forbidden");
    assertEquals(result.httpStatus, 403);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    assertEquals((result.output as { message: string }).message, "Forbidden");
});

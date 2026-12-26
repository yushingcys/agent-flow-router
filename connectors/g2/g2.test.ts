import { assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import {
    loadFixture,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";
import type { RunInput } from "@shared/core";

const fixtures = fromFileUrl(new URL("./fixtures/", import.meta.url));
const P = "g2#";

const run = async (id: string, input: RunInput, name: string) =>
    await runEndpoint({
        unit: await testSealedUnit(P + id),
        input,
        mode: "replay",
        fixture: await loadFixture(`${fixtures}synthetic-${name}.json`),
    });

Deno.test("g2: ids over the v2 routes", async () => {
    const urls = Object.values((await testBundle()).endpoints)
        .filter((d) => d.provider === "g2")
        .map((d) => `${d.id} ${d.request.url}`).sort();
    assertEquals(
        urls,
        [
            "categories",
            "product_ratings/{product_id}",
            "products",
            "products/{product_id}",
            "products/{product_id}/competitors",
            "products/{product_id}/reviews",
        ].map((path) => `${P}${path} https://data.g2.com/api/v2/${path}`)
            .sort(),
    );
});

Deno.test("products and ratings (synthetic): bracketed filters repeat, one request each", async () => {
    const products = await run(
        "products",
        {
            queryParams: {
                "filter[slug][]": ["product-one", "product-two"],
                "page[size]": 2,
            },
        },
        "products",
    );
    assertEquals(products.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });
    const ratings = await run(
        "product_ratings/{product_id}",
        { pathParams: { product_id: "product-one" } },
        "ratings",
    );
    assertEquals(ratings.httpStatus, 200);
});

Deno.test("401 (synthetic): the JSON:API error title, zero-billed", async () => {
    const result = await run("categories", {}, "bad-credentials");
    assertEquals(result.usage, { credits: {}, evidence: {} });
    assertEquals(
        (result.output as { message: string }).message,
        "Bad Credentials",
    );
});

Deno.test("inputs: an unknown field in a comma list is refused", async () => {
    const unit = await testSealedUnit(P + "products/{product_id}");
    await assertRejects(
        () =>
            runEndpoint({
                unit,
                input: {
                    pathParams: { product_id: "product-one" },
                    queryParams: { include: "vendor,secrets" },
                },
                mode: "replay",
            }),
        Error,
        "INVALID_INPUT",
    );
});

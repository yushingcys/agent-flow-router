import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zParallelShoppingBody } from "./schema/inputs.ts";

/** POST /v1/shopping/search - products with live store prices. BILLING:
 *  $0.005 per request, up to 40 results included. */
export default defineEndpoint({
    meta: {
        displayName: "Parallel Shopping Search",
        summary: "Find products to buy, with prices across stores.",
        description: "Search live store listings from many retailers. " +
            "Returns each product's store page, price, original price, " +
            "currency, brand, rating, condition and availability, plus " +
            "other stores' offers for the same product when known. Filter " +
            "by price, condition and country.",
        docsUrl:
            "https://docs.parallel.ai/shopping-search/shopping-search-quickstart",
        categories: ["google-shopping"],
    },
    endpoint: "/shopping/search",
    request: { method: "POST", path: "/v1/shopping/search" },
    input: { schema: { body: zParallelShoppingBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.005 },
        },
    },
});

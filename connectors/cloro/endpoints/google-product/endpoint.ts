import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "cloro Google Shopping Product",
        summary:
            "Get a Google Shopping product's store offers, specs and reviews from a product token.",
        description: "Open the product panel behind a Google shopping card " +
            "and get it as structured JSON: merchant offers with prices and " +
            "links, description, specifications, reviews, images and related " +
            "products. Pass the productResultToken of a shopping card or " +
            "inline product returned by cloro#monitor/google or " +
            "cloro#monitor/aimode.",
        docsUrl: "https://cloro.com/docs/api-reference/endpoint/google/product",
        categories: ["google-shopping"],
        notes: [
            "Billing: 1 credit per product returned; errors are free.",
            "A token expires five minutes after the search that issued it " +
            "(410 productResultTokenExpired): use it at once.",
        ],
    },
    request: { method: "POST", path: "/monitor/google/product" },
    input: {
        schema: {
            body: z.strictObject({
                productResultToken: z.string().min(1).max(512).describe(
                    "The token of a shopping card or inline product, sent " +
                        "unchanged. It carries the query, locale and location.",
                ),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});

// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Shop Product",
        summary:
            "Fetch TikTok Shop product details (title, price, sales, seller, and ratings) from a product URL.",
        description:
            "Fetch TikTok Shop product details (title, price, sales, seller, and ratings) from a product URL.",
        docsUrl: "https://getanyapi.com/api/tiktok-shop/product",
        categories: ["tiktok-shop"],
    },
    endpoint: "/tiktok_shop.product",
    request: { method: "POST", path: "/v1/run/tiktok_shop.product" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00095 },
            label: "request",
        },
    },
});

// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Shop Search",
        summary:
            "Search TikTok Shop products by keyword across 15 countries: price, sales, rating, and seller info per product, in one normalized response.",
        description:
            "Search TikTok Shop products by keyword across 15 countries: price, sales, rating, and seller info per product, in one normalized response.",
        docsUrl: "https://getanyapi.com/api/tiktok-shop/search",
        categories: ["tiktok-shop"],
    },
    endpoint: "/tiktok_shop.search",
    request: { method: "POST", path: "/v1/run/tiktok_shop.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00095 },
            label: "request",
        },
    },
});

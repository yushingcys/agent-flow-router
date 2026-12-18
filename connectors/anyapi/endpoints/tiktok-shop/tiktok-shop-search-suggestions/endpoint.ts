// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Shop Search Suggestions",
        summary:
            "Get TikTok Shop search autocomplete terms for a keyword: the long-tail queries shoppers actually type, for keyword and demand research.",
        description:
            "Get TikTok Shop search autocomplete terms for a keyword: the long-tail queries shoppers actually type, for keyword and demand research.",
        docsUrl: "https://getanyapi.com/api/tiktok-shop/search-suggestions",
        categories: ["tiktok-shop"],
    },
    endpoint: "/tiktok_shop.search_suggestions",
    request: { method: "POST", path: "/v1/run/tiktok_shop.search_suggestions" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00095 },
            label: "request",
        },
    },
});

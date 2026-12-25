// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Reels Web Search",
        summary:
            "Search Instagram Reels by keyword, optionally narrowed by recency: matching reels with like and comment counts, caption, creator, and duration.",
        description:
            "Search Instagram Reels by keyword, optionally narrowed by recency: matching reels with like and comment counts, caption, creator, and duration. No view counts; for those, use instagram.reels_search.",
        docsUrl: "https://getanyapi.com/api/instagram/web-reels-search",
        categories: ["instagram"],
    },
    endpoint: "/instagram.web_reels_search",
    request: { method: "POST", path: "/v1/run/instagram.web_reels_search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00119 },
            label: "request",
        },
    },
});

// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Search Suggestions",
        summary:
            "Get the search terms TikTok suggests for a keyword, each with its language and relative weight - the queries real TikTok users type around your topic.",
        description:
            "Get the search terms TikTok suggests for a keyword, each with its language and relative weight - the queries real TikTok users type around your topic.",
        docsUrl: "https://getanyapi.com/api/tiktok/search-suggestions",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.search_suggestions",
    request: { method: "POST", path: "/v1/run/tiktok.search_suggestions" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00045 },
            label: "request",
        },
    },
});

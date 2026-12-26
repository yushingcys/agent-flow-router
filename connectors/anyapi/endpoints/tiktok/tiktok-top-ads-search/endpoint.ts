// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Top Ads Search",
        summary:
            "Search TikTok Creative Center top video ads by keyword, with campaign objective, performance percentile, and time-window filters.",
        description:
            "Search TikTok Creative Center top video ads by keyword, with campaign objective, performance percentile, and time-window filters.",
        docsUrl: "https://getanyapi.com/api/tiktok/top-ads-search",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.top_ads_search",
    request: { method: "POST", path: "/v1/run/tiktok.top_ads_search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});

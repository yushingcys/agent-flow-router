// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web V2: Get search suggestions",
        summary: "Get search suggestions",
        description:
            "### Purpose:\n- Get YouTube search suggestions (autocomplete)\n- Similar to suggestions shown when typing in YouTube search box\n\n### Parameters:\n- keyword: Search keyword (required)\n- language: Language code (optional, default en)\n  - en: English\n  - zh-cn: Simplified Chinese\n  - ja: Japanese\n  - ko: Korean\n- region: Region code (optional, default US)\n  - US: United States\n  - SG: Singapore\n  - CN: China\n  - JP: Japan\n  - KR: Korea\n\n### Returns:\n- keyword: Search keyword\n- suggestions: Suggestions list (array of strings)\n- total_count: Number of suggestions\n\n### Notes:\n- Suggestions vary by language and region\n- Typically returns 10-20 suggestions\n- Very fast response (< 1 second)",
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_search_suggestions_api_v1_youtube_web_v2_get_search_suggestions_get",
        categories: ["youtube"],
    },
    request: {
        method: "GET",
        path: "/api/v1/youtube/web_v2/get_search_suggestions",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

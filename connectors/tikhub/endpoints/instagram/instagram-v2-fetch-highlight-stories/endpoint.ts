// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V2: Get highlight stories",
        summary: "Get highlight stories",
        description:
            '### Purpose:\n- Get all stories in a specific highlight\n- Need to get highlight ID from fetch_user_highlights first\n### Parameters:\n- highlight_id: Highlight ID (with or without "highlight:" prefix)\n### Return:\n- `data.items`: List of stories with image/video URLs, publish time, etc.',
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V2-API/fetch_highlight_stories_api_v1_instagram_v2_fetch_highlight_stories_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v2/fetch_highlight_stories",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});

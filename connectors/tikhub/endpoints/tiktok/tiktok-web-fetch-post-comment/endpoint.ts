// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Get video comments",
        summary: "Get video comments",
        description:
            "### Purpose:\n- Get video comments\n### Parameters:\n- aweme_id: Video id\n- cursor: Page cursor\n- count: Number per page\n- current_region: Current region, default is empty.\n### Return:\n- Video comments",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_post_comment_api_v1_tiktok_web_fetch_post_comment_get",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/api/v1/tiktok/web/fetch_post_comment" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

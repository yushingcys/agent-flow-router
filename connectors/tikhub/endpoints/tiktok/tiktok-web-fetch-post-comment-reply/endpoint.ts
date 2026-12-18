// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Get video comment replies",
        summary: "Get video comment replies",
        description:
            "### Purpose:\n- Get video comment replies\n### Parameters:\n- item_id: Video id\n- comment_id: Comment id\n- cursor: Page cursor\n- count: Number per page\n- current_region: Current region, default is empty.\n### Return:\n- Video comment replies",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_post_comment_reply_api_v1_tiktok_web_fetch_post_comment_reply_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/web/fetch_post_comment_reply",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

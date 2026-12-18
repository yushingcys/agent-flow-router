// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo App: Get post detail",
        summary: "Get post detail",
        description:
            "### Purpose:\n- Get detailed information of specified post.\n### Parameters:\n- status_id: Post ID (required)\n### Return:\n- Post detailed data, including full text, images, videos, likes, comments, reposts count, etc.\n### Note:\n- May not be available if post has been deleted or set to private",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-App-API/fetch_status_detail_api_v1_weibo_app_fetch_status_detail_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/app/fetch_status_detail" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Creator: Get creator content creation category",
        summary: "Get creator content creation category",
        description:
            "### Purpose:\n- Get Douyin creator platform content creation category list\n### Parameters:\n- No additional parameters required\n### Return:\n- Content creation category data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Creator-API/fetch_creator_content_category_api_v1_douyin_creator_fetch_creator_content_category_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/creator/fetch_creator_content_category",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

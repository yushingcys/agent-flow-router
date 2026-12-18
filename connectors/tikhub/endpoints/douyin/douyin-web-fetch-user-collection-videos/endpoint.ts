// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Get user collection video data",
        summary: "Get user collection video data",
        description:
            "### Purpose:\n- Get user collection video data\n### Parameters:\n- cookie: User's web version of Douyin Cookie (This interface requires users to provide their own Cookie)\n- max_cursor: Maximum cursor\n- count: Maximum number\n### Return:\n- User video data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_user_collection_videos_api_v1_douyin_web_fetch_user_collection_videos_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/web/fetch_user_collection_videos",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Get single video comments data",
        summary: "Get single video comments data",
        description:
            "### Purpose:\n- Get single video comments data\n### Parameters:\n- aweme_id: Video id\n- cursor: Cursor\n- count: Number\n### Return:\n- Comments data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_video_comments_api_v1_douyin_web_fetch_video_comments_get",
        categories: ["douyin"],
    },
    request: { method: "GET", path: "/api/v1/douyin/web/fetch_video_comments" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

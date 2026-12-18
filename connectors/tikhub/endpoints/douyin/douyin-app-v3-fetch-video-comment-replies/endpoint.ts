// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin App V3: Get comment replies data of specified video",
        summary: "Get comment replies data of specified video",
        description:
            "### Purpose:\n- Get comment replies data of specified video\n### Parameters:\n- item_id: Video id\n- comment_id: Comment id\n- cursor: Cursor, used for paging, the first page is 0, the second page is the cursor value in the first response.\n- count: Number Please keep the default, otherwise there will be BUG.\n### Return:\n- Comment replies data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/fetch_video_comments_reply_api_v1_douyin_app_v3_fetch_video_comment_replies_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/app/v3/fetch_video_comment_replies",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

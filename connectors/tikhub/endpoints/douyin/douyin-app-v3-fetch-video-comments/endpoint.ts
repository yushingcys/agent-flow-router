// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin App V3: Get single video comments data",
        summary: "Get single video comments data",
        description:
            "### Purpose:\n- Get single video comments data\n### Parameters:\n- aweme_id: Video id\n- cursor: Cursor, used for paging, the first page is 0, the second page is the cursor value in the first response.\n- count: Number Please keep the default, otherwise there will be BUG.\n### Return:\n- Comments data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/fetch_video_comments_api_v1_douyin_app_v3_fetch_video_comments_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/app/v3/fetch_video_comments",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

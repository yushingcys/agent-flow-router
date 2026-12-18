// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin App V3: Get video list of specified hashtag",
        summary: "Get video list of specified hashtag",
        description:
            "### Purpose:\n- Get video list of specified hashtag\n### Parameters:\n- ch_id: Hashtag id\n- cursor: Cursor, used for paging, the first page is 0, the second page is the cursor value in the first response.\n- sort_type: 0: Comprehensive sorting 1: Most likes 2: Latest release\n- count: Number Please keep the default, otherwise there will be BUG.\n### Return:\n- Hashtag video list data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/fetch_hashtag_video_list_api_v1_douyin_app_v3_fetch_hashtag_video_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/app/v3/fetch_hashtag_video_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

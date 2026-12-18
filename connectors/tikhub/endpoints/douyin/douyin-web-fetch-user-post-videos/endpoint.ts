// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Get user homepage video data",
        summary: "Get user homepage video data",
        description:
            "### Purpose:\n- Get user homepage video data\n- Note: Please try to use the APP interface instead of the WEB API, because the WEB API may be unstable.\n### Parameters:\n- sec_user_id: User sec_user_id\n- max_cursor: Paging cursor, pass 0 for the first request, and then pass the max_cursor returned by the previous request for paging each time.\n- count: Maximum count number, it is recommended not to exceed 20\n- filter_type: Filter type, optional parameters are as follows:\n    - 0: Default sorting\n    - 3: Sort by popularity\n- cookie: User's web version of Douyin Cookie (This interface can accept users to provide their own Cookie)\n### Return:\n- User video data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_user_post_videos_api_v1_douyin_web_fetch_user_post_videos_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/web/fetch_user_post_videos",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

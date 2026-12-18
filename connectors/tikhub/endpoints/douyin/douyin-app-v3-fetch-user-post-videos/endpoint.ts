// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin App V3: Get user homepage video data",
        summary: "Get user homepage video data",
        description:
            "### Purpose:\n- Get user homepage video data\n### Parameters:\n- sec_user_id: User sec_user_id\n- max_cursor: Maximum cursor, used for paging, the first page is 0, the second page is the max_cursor value in the first response.\n- count: Maximum count number, do not exceed 20, it is recommended to keep it unchanged.\n- sort_type: Sort type, optional values are as follows:\n    - `0`: Latest sorting - default\n    - `1`: Hottest sorting\n- channel: Douyin channel version, optional values are as follows:\n    - `normal`: Normal Douyin - default\n    - `lite`: Douyin Lite\n    - Note: The normal Douyin may fail to show the latest videos on certain user homepages. In that case, switch to the Lite channel to get the user's latest posted videos.\n### Return:\n- User video data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/fetch_user_post_videos_api_v1_douyin_app_v3_fetch_user_post_videos_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/app/v3/fetch_user_post_videos",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

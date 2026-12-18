// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin App V3: Get series video list",
        summary: "Get series video list",
        description:
            "### Purpose:\n- Get series/playlet video list\n### Parameters:\n- series_id: Series id\n- cursor: Cursor, used for paging, the first page is 0, the second page is usually the value of count (e.g., 15).\n### Return:\n- Series video list data\n### Note:\n- This interface returns all video list in the series\n- The aweme_list in the response contains video information of each episode\n- The has_more field indicates whether there is more data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/fetch_series_video_list_api_v1_douyin_app_v3_fetch_series_video_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/app/v3/fetch_series_video_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

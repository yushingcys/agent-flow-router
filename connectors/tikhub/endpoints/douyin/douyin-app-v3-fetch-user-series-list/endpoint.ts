// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin App V3: Get user series list",
        summary: "Get user series list",
        description:
            "### Purpose:\n- Get user's series/playlet collection list\n### Parameters:\n- user_id: User id\n- sec_user_id: User encrypted id\n- cursor: Cursor, used for paging, the first page is 0, the second page is the cursor value in the first response.\n### Return:\n- User series list data\n### Note:\n- This interface returns all series collections published by the user\n- The series_id in the response can be used to get series details and video list",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/fetch_user_series_list_api_v1_douyin_app_v3_fetch_user_series_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/app/v3/fetch_user_series_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

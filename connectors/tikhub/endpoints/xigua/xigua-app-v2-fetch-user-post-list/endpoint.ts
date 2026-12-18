// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xigua App V2: Get user post list",
        summary: "Get user post list",
        description:
            "### Purpose:\n- Get user post list\n### Parameters:\n- user_id: User id\n- max_behot_time: Maximum behavior time, default empty, pass empty for the first request, pass the max_behot_time returned by the previous request for subsequent requests\n- The value of max_behot_time can be the JSON path: $.data.data.[-1].behot_time\n- That is, the cursor value of the last element in data\n### Return:\n- Post list",
        docsUrl:
            "https://api.tikhub.io/#/Xigua-App-V2-API/fetch_user_post_list_api_v1_xigua_app_v2_fetch_user_post_list_get",
        categories: ["xigua"],
    },
    request: {
        method: "GET",
        path: "/api/v1/xigua/app/v2/fetch_user_post_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

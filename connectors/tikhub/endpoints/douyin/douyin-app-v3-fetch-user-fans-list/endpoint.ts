// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin App V3: Get user fans list",
        summary: "Get user fans list",
        description:
            "### Purpose:\n- Get user fans list\n### Parameters:\n- sec_user_id: User sec_user_id\n- max_time: Maximum timestamp, default is 0, get from the returned data later, used for paging.\n- count: Number, default is 20, it is recommended to keep it unchanged.\n### Return:\n- Fans list",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/fetch_user_fans_list_api_v1_douyin_app_v3_fetch_user_fans_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/app/v3/fetch_user_fans_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

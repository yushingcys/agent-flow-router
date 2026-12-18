// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu: Get XingTu kolid by Douyin User ID",
        summary: "Get XingTu kolid by Douyin User ID",
        description:
            "### Purpose:\n- Get XingTu kolid by Douyin User ID\n- Price: 0.001$ / time\n### Parameters:\n- uid: User ID, can be obtained from the following interfaces:\n    - `/api/v1/douyin/web/fetch_user_profile_by_uid`\n    - `/api/v1/douyin/web/fetch_user_profile_by_short_id`\n    - `/api/v1/douyin/web/handler_user_profile`\n    - `/api/v1/douyin/web/handler_user_profile_v2`\n    - `/api/v1/douyin/web/handler_user_profile_v3`\n    - `/api/v1/douyin/app/v3/handler_user_profile`\n### Return:\n- XingTu kolid",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-API/get_xingtu_kolid_by_uid_api_v1_douyin_xingtu_get_xingtu_kolid_by_uid_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu/get_xingtu_kolid_by_uid",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

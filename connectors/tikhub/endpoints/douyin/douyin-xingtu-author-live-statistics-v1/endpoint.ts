// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu: Get Author Live Statistics V1",
        summary: "Get Author Live Statistics V1",
        description:
            "### Purpose:\n- Get the author's live-streaming statistics\n- The interface data is requested using an enterprise account, which is more expensive.\n### Parameters:\n- oAuthorId: Xingtu author id, can be obtained from the following interfaces:\n    - `/api/v1/douyin/xingtu/get_xingtu_kolid_by_uid`\n    - `/api/v1/douyin/xingtu/get_xingtu_kolid_by_sec_user_id`\n    - `/api/v1/douyin/xingtu/get_xingtu_kolid_by_unique_id`\n- liveType (optional): Live type, ALL / GAME / ECOMMERCE / OTHER\n- period (optional): Time period, DAY_30 / DAY_90\n- onlyStarOrder (optional): Whether to count Xingtu orders only, true / false\n- flowType (optional): Flow type, EXCLUDE / INCLUDE\n- All of the above are optional and fall back to the upstream defaults\n### Return:\n- Author live-streaming statistics",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-API/author_live_statistics_v1_api_v1_douyin_xingtu_author_live_statistics_v1_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu/author_live_statistics_v1",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});

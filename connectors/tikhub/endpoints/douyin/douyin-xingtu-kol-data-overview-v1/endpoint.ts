// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu: Get kol Data Overview V1",
        summary: "Get kol Data Overview V1",
        description:
            "### Purpose:\n- Get kol Data Overview V1\n- The interface data is requested using an enterprise account, which is more expensive.\n- Price: 0.02$ / time\n### Parameters:\n- kolId: User kolId, can be obtained from the following interfaces:\n    - `/api/v1/douyin/xingtu/get_xingtu_kolid_by_uid`\n    - `/api/v1/douyin/xingtu/get_xingtu_kolid_by_sec_user_id`\n    - `/api/v1/douyin/xingtu/get_xingtu_kolid_by_unique_id`\n- _type: Type, supports the following parameters:\n    - _1 :Personal Video\n    - _2 :Xingtu Video\n- _range: Range, supports the following parameters:\n    - _2 :Last 30 days\n    - _3 :Last 90 days\n- flowType: Flow Type, supports the following parameters:\n    - 1 : Default\n- onlyAssign (optional): Whether assigned, the specific parameters are as follows:\n    - Not provided : Use API default behavior\n    - false : All data\n    - true : Only assigned data\n### Return:\n- kol Data Overview",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-API/kol_data_overview_v1_api_v1_douyin_xingtu_kol_data_overview_v1_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu/kol_data_overview_v1",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});

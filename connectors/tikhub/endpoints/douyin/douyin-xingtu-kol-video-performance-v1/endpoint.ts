// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu: Get kol Video Performance V1",
        summary: "Get kol Video Performance V1",
        description:
            "### Purpose:\n- Get kol Video Performance V1\n- The interface data is requested using an enterprise account, which is more expensive.\n- Price: 0.02$ / time\n### Parameters:\n- kolId: User kolId, can be obtained from the following interfaces:\n    - `/api/v1/douyin/xingtu/get_xingtu_kolid_by_uid`\n    - `/api/v1/douyin/xingtu/get_xingtu_kolid_by_sec_user_id`\n    - `/api/v1/douyin/xingtu/get_xingtu_kolid_by_unique_id`\n- onlyAssign: Whether to display only assigned works, the specific parameters are as follows:\n    - false : Show all, including personal works and assigned works, default value.\n    - true : Only display assigned works from XingTu.\n### Return:\n- kol Video Performance",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-API/kol_video_performance_v1_api_v1_douyin_xingtu_kol_video_performance_v1_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu/kol_video_performance_v1",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Xingtu V2: Get Excellent Case Category List",
        summary: "Get Excellent Case Category List",
        description:
            "### Purpose:\n- Get the excellent case category list in the user connection funnel\n- Price: 0.002$ / time\n### Parameters:\n- platform_source: Platform source, default 1\n### Return:\n- Excellent case category list data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_excellent_case_category_list_api_v1_douyin_xingtu_v2_get_excellent_case_category_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_excellent_case_category_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

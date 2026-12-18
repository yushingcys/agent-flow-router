// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Demander MCN List",
        summary: "Get Demander MCN List",
        description:
            "### Purpose:\n- Search MCN organization list\n- Price: 0.002$ / time\n### Parameters:\n- mcn_name: MCN name, supports fuzzy search\n- page: Page number, default 1\n- order_by: Sort by, `platform_scores`=platform scores\n### Return:\n- MCN organization list data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_demander_mcn_list_api_v1_douyin_xingtu_v2_get_demander_mcn_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_demander_mcn_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.005 },
        },
    },
});

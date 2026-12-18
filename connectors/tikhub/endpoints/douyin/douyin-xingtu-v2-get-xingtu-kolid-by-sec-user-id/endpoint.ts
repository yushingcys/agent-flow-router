// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Xingtu V2: Get Xingtu Author ID by Douyin sec_user_id",
        summary: "Get Xingtu Author ID by Douyin sec_user_id",
        description:
            "### Purpose:\n- Get Xingtu author ID by Douyin sec_user_id\n- Price: 0.002$ / time\n### Parameters:\n- sec_user_id: Douyin user sec_user_id, obtainable from Douyin user-profile endpoints\n### Return:\n- Xingtu author ID data; returns exist=false if the user does not exist or has not joined Xingtu",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_xingtu_kolid_by_sec_user_id_api_v1_douyin_xingtu_v2_get_xingtu_kolid_by_sec_user_id_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_xingtu_kolid_by_sec_user_id",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});

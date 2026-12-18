// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Xingtu V2: Get Xingtu Author ID by Douyin unique_id",
        summary: "Get Xingtu Author ID by Douyin unique_id",
        description:
            "### Purpose:\n- Get Xingtu author ID by Douyin unique_id\n- Price: 0.002$ / time\n### Parameters:\n- unique_id: Douyin unique_id\n### Return:\n- Xingtu author ID data; returns exist=false if the user does not exist or has not joined Xingtu",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_xingtu_kolid_by_unique_id_api_v1_douyin_xingtu_v2_get_xingtu_kolid_by_unique_id_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_xingtu_kolid_by_unique_id",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});

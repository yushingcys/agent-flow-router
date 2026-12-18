// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Resource List",
        summary: "Get Resource List",
        description:
            "### Purpose:\n- Get marketing activity resource list\n- Price: 0.002$ / time\n### Parameters:\n- resource_id: Resource ID\n### Return:\n- Marketing activity resource data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_resource_list_api_v1_douyin_xingtu_v2_get_resource_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_resource_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

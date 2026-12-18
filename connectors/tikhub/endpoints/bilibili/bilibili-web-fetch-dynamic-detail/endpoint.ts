// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Web: Get dynamic detail",
        summary: "Get dynamic detail",
        description:
            "### Purpose:\n- Get detail information of specified dynamic (v1 API)\n- For image / text / article dynamics; returns full module_stat (with favorite / coin)\n- For video dynamics (DYNAMIC_TYPE_AV) use the v2 endpoint instead\n### Parameters:\n- dynamic_id: Dynamic id\n### Return:\n- Dynamic detail data",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Web-API/fetch_dynamic_detail_api_v1_bilibili_web_fetch_dynamic_detail_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/web/fetch_dynamic_detail",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

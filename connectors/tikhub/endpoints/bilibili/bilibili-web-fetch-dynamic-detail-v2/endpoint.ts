// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Web: Get dynamic detail v2",
        summary: "Get dynamic detail v2",
        description:
            "### Purpose:\n- Get detail information of specified dynamic (v2 API)\n- Use this endpoint for video dynamics (DYNAMIC_TYPE_AV)\n- module_stat only contains comment / forward / like; for favorite / coin on image / text / article dynamics use the v1 endpoint\n### Parameters:\n- dynamic_id: Dynamic id\n### Return:\n- Dynamic detail data",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Web-API/fetch_dynamic_detail_v2_api_v1_bilibili_web_fetch_dynamic_detail_v2_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/web/fetch_dynamic_detail_v2",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

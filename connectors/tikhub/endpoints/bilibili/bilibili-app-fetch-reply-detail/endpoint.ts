// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili App: Get reply detail",
        summary: "Get reply detail",
        description:
            "### Purpose:\n- Get reply detail (second level comments)\n### Parameters:\n- root: Root comment ID (required)\n- av_id: AV ID (choose one of av_id or bv_id)\n- bv_id: BV ID (choose one of av_id or bv_id)\n- next_offset: Next page cursor\n- ps: Page size\n### Return:\n- Reply data",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-App-API/fetch_reply_detail_api_v1_bilibili_app_fetch_reply_detail_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/app/fetch_reply_detail" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Video search suggest",
        summary: "Video search suggest",
        description:
            "### Purpose:\n- Get keyword auto-complete suggestions for video search\n### Parameters:\n- query: Search keyword\n### Return:\n- Matched keyword suggestion list",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_item_sug_api_v1_douyin_index_fetch_item_sug_post",
        categories: ["douyin"],
    },
    request: { method: "POST", path: "/api/v1/douyin/index/fetch_item_sug" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

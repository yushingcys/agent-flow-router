// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Bilibili Web: Get comprehensive popular video information",
        summary: "Get comprehensive popular video information",
        description:
            "### Purpose:\n- Get comprehensive popular video information\n### Parameters:\n- pn: Page number\n### Return:\n- comprehensive popular video information",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Web-API/fetch_collect_folders_api_v1_bilibili_web_fetch_com_popular_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/web/fetch_com_popular" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

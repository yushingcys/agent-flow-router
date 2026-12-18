// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Web: Get hot search data",
        summary: "Get hot search data",
        description:
            "### Purpose:\n- Get hot search data\n### Parameters:\n- limit: Return number\n### Return:\n- Hot search data\n### Note:\n- limit default is 10, maximum is 50",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Web-API/fetch_hot_search_api_v1_bilibili_web_fetch_hot_search_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/web/fetch_hot_search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

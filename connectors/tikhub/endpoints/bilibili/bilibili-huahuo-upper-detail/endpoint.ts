// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get creator profile",
        summary: "Get creator profile",
        description:
            "### Purpose:\n- Retrieve a complete commercial profile for creator evaluation, campaign\n  selection, and collaboration pricing analysis.\n\n### Parameters:\n- `upper_mid`: Required creator UID.\n\n### Returns:\n- Basic profile, collaboration prices in `upper_prices`, overview metrics\n  in `overview_v3`, and content/persona labels.\n- Video category and duration distributions, follower demographics in\n  `*_distributions`, and viewer demographics in `*_distributions_audience`.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/upper_detail_api_v1_bilibili_huahuo_upper_detail_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/huahuo/upper_detail" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});

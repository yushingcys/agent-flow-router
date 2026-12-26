// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Search creator suggestions",
        summary: "Search creator suggestions",
        description:
            "### Purpose:\n- Return creator suggestions for a nickname fragment or UID, suitable for\n  autocomplete fields and creator selection.\n\n### Parameters:\n- `nickname_or_mids`: Required nickname fragment or creator UID.\n- `page`: One-based page number.\n- `panel_type`: Industry strategy panel, using the same values as `search_upper`.\n- `marketing_target`: Marketing objective, using the same values as `search_upper`.\n- `cpm_type` / `play_median_traffic_type`: Metric traffic scope; 1=all\n  traffic and 2=organic traffic.\n- `cpm_cycle` / `play_median_cycle`: Measurement window; 1=7 days,\n  2=15 days, and 3=30 days.\n\n### Returns:\n- Suggested creators and pagination information, typically including UID,\n  nickname, avatar, and basic account details.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/search_upper_suggest_api_v1_bilibili_huahuo_search_upper_suggest_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/search_upper_suggest",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});

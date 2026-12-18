// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Music Chart List",
        summary: "Music Chart List",
        description:
            "### Purpose:\n- Get TikTok music chart list data\n### Parameters:\n- scene: Chart type\n    - 0: Top 50 (Popular top 50)\n    - 1: Viral 50 (Viral top 50)\n- cursor: Pagination cursor, default 0\n- count: Number per page, default 50, max 50\n### Return:\n- Music chart data, including song info, ranking changes, etc.",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_music_chart_list_api_v1_tiktok_app_v3_fetch_music_chart_list_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_music_chart_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

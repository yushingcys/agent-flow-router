// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Ads: Get top contents item detail",
        summary: "Get top contents item detail",
        description:
            "### Purpose:\n- Get detailed data of a single video from the Top Contents ranking\n- Returns top comments and author profile on top of the ranking data\n\n### Parameters:\n- item_id: Video ID, obtained from `itemInfo.itemID` of /get_top_contents_list\n- period_end_timestamp: Period end timestamp in seconds, required\n    - Generate this value from the target ranking date; it is not returned by another endpoint\n    - Example: `1785024000`; do not pass `0`, which returns an empty result\n    - For period_dimension 1, pass a Sunday 00:00 UTC timestamp; other dates return no data\n    - For period_dimension 3 or 5, any past date works\n    - If item_id comes from /get_top_contents_list, reuse that ranking query's timestamp\n- period_dimension: Period, one of 1 / 3 / 5, default 3, recommended to match the ranking query\n- country_code: Country code of the ranking the video belongs to, default US\n- cookie: Custom Cookie string, optional parameter, you can use your own Cookie to get more data\n\n### Note:\n- Prefer passing the same country_code used for the ranking query, e.g. `TH` for a video taken from the TH ranking, to avoid an extra lookup\n\n### Return Description:\n- `entityInfo`: Video detail (itemInfo / itemMetrics / itemAuthorInfo / itemAuthorMetrics / contentTags / commentInfos)",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Ads-API/get_top_contents_item_detail_api_v1_tiktok_ads_get_top_contents_item_detail_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/ads/get_top_contents_item_detail",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

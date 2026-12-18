// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Ads: Get top contents list",
        summary: "Get top contents list",
        description:
            "### Purpose:\n- Get the Top Contents ranking from TikTok Creative Center, which always contains 100 trending videos\n- Filter by content category and sort by views / engagement rate / 6-second view rate for creative research\n\n### Parameters:\n- period_end_timestamp: Period end timestamp in seconds, required\n    - Generate this value from the target ranking date; it is not returned by another endpoint\n    - Example: `1785024000`; do not pass `0`, which returns an empty result\n    - For period_dimension 1, pass a Sunday 00:00 UTC timestamp; other dates return no data\n    - For period_dimension 3 or 5, any past date works\n- period_dimension: Period, default 3\n    - `1`: Weekly ranking\n    - `3`: Daily ranking\n    - `5`: Long-period ranking (covers videos over a longer time span)\n- country_code: Country code, default US, see /get_location_list for options\n- content_label_ids: Content label IDs, comma separated (e.g. `11002,11015`), empty for all. Options:\n    - `11001`: Nature & Animals\n    - `11002`: Beauty & Care\n    - `11003`: Fashion\n    - `11004`: Music & Entertainment\n    - `11005`: Games\n    - `11006`: Education & Work\n    - `11007`: Sports & Outdoor\n    - `11008`: Creativity & Talent\n    - `11009`: Family & Relationship\n    - `11010`: Food & Beverage\n    - `11011`: Vlog & Selfie\n    - `11012`: Society\n    - `11013`: Lifestyle & Leisure\n    - `11014`: Vehicles & Transportation\n    - `11015`: Technology & Finance\n- order_by_metric: Sorting metric, default 1\n    - `1`: By vi...",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Ads-API/get_top_contents_list_api_v1_tiktok_ads_get_top_contents_list_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/ads/get_top_contents_list",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

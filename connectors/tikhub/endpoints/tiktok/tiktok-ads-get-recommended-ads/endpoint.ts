// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Ads: Get recommended ads",
        summary: "Get recommended ads",
        description:
            '### Purpose:\n- Get similar recommended ads based on a specified ad\n- Discover excellent ad cases in the same industry or with similar styles\n- Provide more references and inspiration for ad creativity\n\n### Parameters:\n- material_id: Reference ad material ID, required parameter\n- industry: Industry ID, e.g., Games: 25308000000\n- country_code: Country code, e.g., US, UK, JP\n- cookie: Custom Cookie string, optional parameter, can be used to fetch more data\n\n### Note:\n- If you\'ve applied one or more filters and there\'s no result returned, try adjusting or removing some of them. The TikTok Creator dataset only includes a selection of popular records and may not contain the complete set of data.\n\n### Return Description:\n- `materials`: Recommended ad materials list\n  - `ad_title`: Ad title\n  - `brand_name`: Brand name\n  - `cost`: Cost level\n  - `ctr`: Click-through rate\n  - `favorite`: Whether favorited\n  - `id`: Ad ID\n  - `industry_key`: Industry key\n  - `is_search`: Whether search result\n  - `like`: Like count\n  - `objective_key`: Ad objective key\n  - `tag`: Tag\n  - `video_info`: Video information\n    - `vid`: Video ID\n    - `duration`: Duration in seconds\n    - `cover`: Cover image URL\n    - `video_url`: Video playback URLs\n      - `360p`: 360p quality\n      - `480p`: 480p quality\n      - `540p`: 540p quality\n      - `720p`: 720p quality\n    - `width`: Video width\n    - `height`: Video height\n\n### Example Response:\n```json\n{\n  "code": 200,\n  "router": "/api/v1/tiktok/ads/get_r...',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Ads-API/get_recommended_ads_api_v1_tiktok_ads_get_recommended_ads_post",
        categories: ["tiktok"],
    },
    request: { method: "POST", path: "/api/v1/tiktok/ads/get_recommended_ads" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Ads: Get top ads spotlight",
        summary: "Get top ads spotlight",
        description:
            "### Purpose:\n- Get top ads spotlight for specific industries, showcasing the most popular ad cases\n- Analyze creative trends and excellent cases within the industry\n- Provide inspiration and reference for ad creative production\n\n### Parameters:\n- industry: Industry ID, optional, returns cross-industry list if omitted, e.g., Education: 25000000000\n- page: Page number, default 1\n- limit: Items per page, default 20\n- cookie: Custom Cookie string, optional parameter, can be used to fetch more data\n\n### Note:\n- If you've applied one or more filters and there's no result returned, try adjusting or removing some of them. The TikTok Creator dataset only includes a selection of popular records and may not contain the complete set of data.\n\n### Return Description:\n- `materials`: Ad materials list\n  - `cost`: Cost level\n  - `ctr`: Click-through rate\n  - `highlight`: Highlight description\n  - `id`: Ad ID\n  - `like`: Like count\n  - `video_info`: Video information\n    - `vid`: Video ID\n    - `duration`: Duration in seconds\n    - `cover`: Cover image URL\n    - `video_url`: Video playback URLs in multiple qualities\n      - `360p`: 360p quality video URL\n      - `480p`: 480p quality video URL\n      - `540p`: 540p quality video URL\n      - `720p`: 720p quality video URL\n    - `width`: Video width\n    - `height`: Video height\n- `pagination`: Pagination info\n  - `page`: Current page\n  - `size`: Items per page\n  - `total`: Total count\n  - `has_more`: Whether there are more items\n\n### Example R...",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Ads-API/get_top_ads_spotlight_api_v1_tiktok_ads_get_top_ads_spotlight_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/ads/get_top_ads_spotlight",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

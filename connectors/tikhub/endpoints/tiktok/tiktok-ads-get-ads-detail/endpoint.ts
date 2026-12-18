// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Ads: Get single ad detail",
        summary: "Get single ad detail",
        description:
            "### Purpose:\n- Retrieve detailed information about a single TikTok ad, including creative content, creator info, and engagement data\n- Analyze ad performance metrics such as views, likes, comments, and other core statistics\n- Help advertisers and marketers gain deep insights into specific ad effectiveness and user feedback\n\n### Parameters:\n- ads_id: Ad ID, required parameter, can be obtained from ad lists or TikTok Ads Creative Center\n- cookie: Custom Cookie string, optional parameter, can be used to fetch more data\n\n### Return Description:\n- `ad_title`: Ad title\n- `brand_name`: Brand name\n- `comment`: Comment count\n- `cost`: Cost level (1-5)\n- `country_code`: List of target country codes\n- `ctr`: Click-through rate (percentage)\n- `favorite`: Whether favorited\n- `has_summary`: Whether has summary\n- `highlight_text`: Highlight text\n- `id`: Ad ID\n- `industry_key`: Industry label\n- `is_search`: Whether from search results\n- `keyword_list`: List of keywords\n- `landing_page`: Landing page URL\n- `like`: Like count\n- `objective_key`: Ad objective key\n- `objectives`: List of ad objectives\n  - `label`: Objective label\n  - `value`: Objective value\n- `pattern_label`: List of pattern labels\n- `share`: Share count\n- `source`: Source\n- `source_key`: Source key value\n- `tag`: Tag\n- `video_info`: Video information\n  - `vid`: Video ID\n  - `duration`: Duration (seconds)\n  - `cover`: Cover image URL\n  - `video_url`: Video playback URLs\n    - `720p`: 720p quality video URL\n  - `width`: Video ...",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Ads-API/get_ads_detail_api_v1_tiktok_ads_get_ads_detail_post",
        categories: ["tiktok"],
    },
    request: { method: "POST", path: "/api/v1/tiktok/ads/get_ads_detail" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

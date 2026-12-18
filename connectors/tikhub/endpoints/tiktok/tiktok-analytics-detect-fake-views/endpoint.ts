// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Analytics: Detect fake views in video",
        summary: "Detect fake views in video",
        description:
            "### Purpose:\n- Analyze TikTok video traffic data using advanced algorithms to precisely detect potential fake views and unnatural engagement\n- Evaluate content authenticity and traffic quality based on TikTok's Traffic Pool theory\n- Provide comprehensive fraud risk analysis with in-depth assessment across 8 dimensions and 20+ metrics\n- Deliver professional traffic quality reports and optimization recommendations for creators, MCN agencies, and content managers\n\n### Parameters:\n- item_id: Video ID, required parameter, can be extracted from video URL (e.g., 7460937381265411370 from https://www.tiktok.com/@tiktok/video/7460937381265411370)\n- content_category: Content category, optional parameter, affects engagement rate benchmarks, options include:\n  - default: Default category for general content\n  - entertainment: Entertainment content, expected to have higher engagement\n  - education: Educational content, expected to have moderate engagement and higher save rates\n  - product: Product content, expected to have lower engagement but higher conversion\n  - verified_large: Large verified accounts, expected to have appropriately lower engagement rates\n\n### Return Description:\n- `video_metrics`: Core video metrics\n  - `total_views`: Total number of views\n  - `total_likes`: Total number of likes\n  - `total_comments`: Total number of comments\n  - `total_favorites`: Total number of saves\n  - `total_shares`: Total number of shares\n  - `engagement_rates`: Engagement rate metrics, highe...",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Analytics-API/detect_fake_views_api_v1_tiktok_analytics_detect_fake_views_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/analytics/detect_fake_views",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});

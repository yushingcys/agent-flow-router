// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Shop Web: Get product reviews V2",
        summary: "Get product reviews V2",
        description:
            '### Purpose:\n- Get product reviews with pagination, sorting and filters.\n### Parameters:\n- product_id: Product ID, required.\n- page_start: Page number, default 1.\n- sort_rule: 1=recommended, 2=most recent; default 2.\n- filter_type: 1=all, 2=with images or videos, 3=verified purchase; default 1.\n- filter_value: With filter_type=1, use 6 for all ratings or 1–5 for a star rating. With filter_type=2 or 3, use 1.\n- region: Product or seller region, US/SG/MY/PH/TH/VN/ID/JP/MX; GB and BR are unavailable.\n### Response and usage:\n- Reviews are in data.data.product_reviews.\n- data.data.has_more is a boolean. When true, increment page_start by 1 while keeping filters and sorting unchanged.\n- total_reviews and review_ratings.review_count are strings; ratings are numeric.\n- Review fields include review_rating, review_time, review_text, review_images and is_verified_purchase; optional fields depend on the response.\n- product_reviews may be empty when there are no reviews. The response does not guarantee a page_start field.\n### Response Structure:\n- This example shows the main fields and omits common response fields and some optional fields. Use the fields present in the actual response.\n```json\n{\n  "code": 200,\n  "data": {\n    "code": 0,\n    "message": "success",\n    "data": {\n      "has_more": true,\n      "total_reviews": "100",\n      "product_reviews": [\n        {\n          "review_id": "1234567890",\n          "product_id": "1731128793906516409",\n          "review_rating": 5,\n        ...',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Shop-Web-API/fetch_product_reviews_v2_api_v1_tiktok_shop_web_fetch_product_reviews_v2_get",
        categories: ["tiktok-shop"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/shop/web/fetch_product_reviews_v2",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

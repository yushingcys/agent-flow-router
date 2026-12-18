// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Creator: Get Video Associated Product List",
        summary: "Get Video Associated Product List",
        description:
            '### Purpose:\n- Retrieve the list of products associated with specified videos on TikTok Shop, along with their promotional performance data.\n- Useful for analyzing the number of products linked to each video, the product price range, product detail page links, and sales performance metrics.\n\n### Notes:\n- Requires item_ids (list of video IDs).\n- The time range defaults to the calendar month of the specified start_date.\n- Supports querying multiple videos at once.\n\n### Return Description:\n- `segments`:\n  - `time_selector`: Time filter information (start/end timestamps)\n  - `filter`: Query conditions (video ID list)\n  - `timed_lists`: Product list associated with videos in the selected time range\n    - `videoToProductsMap`:\n      - `item_id`: Video ID\n      - `products`:\n        - `id`: Product ID\n        - `name`: Product name\n        - `cover_image.thumb_url_list`: List of product image URLs\n        - `product_detail_page_url`: Product detail page link\n        - `price_min` / `price_max`: Price range\n      - `stats`:\n        - `product.id`: Product ID\n        - Promotional performance metrics (e.g., sales volume, CTR)\n\n### Example Request Body:\n```json\n{\n  "cookie": "your_cookie",\n  "start_date": "04-01-2025",\n  "item_ids": ["7496499484705246507", "7496110433699482923"]\n}\n```',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Creator-API/get_video_associated_product_list_api_v1_tiktok_creator_get_video_associated_product_list_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/creator/get_video_associated_product_list",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub TikTok Creator: Get Video-Product Association Statistics",
        summary: "Get Video-Product Association Statistics",
        description:
            '### Purpose:\n- Retrieve detailed promotional statistics between a specific TikTok video and a specific product.\n- Supports analyzing metrics such as product views, clicks, sales, order counts, product revenue, and direct revenue.\n- The data is segmented by time intervals (daily/weekly/monthly) to observe trends over time.\n\n### Notes:\n- Requires both item_id (video ID) and product_id (product ID).\n- The time range is based on the calendar month of the specified start_date.\n\n### Return Description:\n- `segments`:\n  - `time_selector`: Time filtering parameters (period, granularity, start_timestamp, end_timestamp)\n  - `filter`: Query conditions (creator_id, item_id, product_id)\n  - `timed_stats`: Segmented statistics list\n    - `start_timestamp`: Start timestamp\n    - `end_timestamp`: End timestamp\n    - `stats`:\n      - `item_id`: Video ID\n      - `product_id`: Product ID\n      - `product_revenue.amount_formatted`: Total product revenue (formatted string, e.g., "$100.00")\n      - `product_revenue.amount`: Total product revenue (numeric)\n      - `direct_revenue.amount_formatted`: Direct sales revenue (formatted string)\n      - `product_sales_cnt`: Number of products sold\n      - `product_view_cnt`: Number of product views\n      - `product_click_cnt`: Number of product clicks\n      - `order_cnt`: Number of orders created\n\n### Example Request Body:\n```json\n{\n  "cookie": "your_cookie",\n  "start_date": "04-01-2025",\n  "item_id": "7496499484705246507",\n  "product_id": "1731050202505...',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Creator-API/get_video_to_product_stats_api_v1_tiktok_creator_get_video_to_product_stats_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/creator/get_video_to_product_stats",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

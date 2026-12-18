// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Creator: Get Creator Live Overview",
        summary: "Get Creator Live Overview",
        description:
            "### Purpose:\n- Retrieve a summary of live streaming performance for a TikTok Shop creator account within a specified time range.\n- By default, it covers one full calendar month starting from the provided `start_date` (e.g., input `04-01-2025` will fetch data for the entire April 2025).\n\n### Response Fields:\n- `segments` (List of segmented data):\n  - `time_selector`: Time period settings (period, start/end timestamps, timezone, locale)\n  - `filter.creator_id`: Creator ID\n  - `timed_stats`: Live performance statistics per time segment, including:\n    - `live_revenue.amount`: Live streaming revenue\n    - `live_show_gpm.amount`: Average revenue per live show\n    - `new_follower_cnt`: Number of new followers\n    - `sku_order_paid_cnt`: Number of SKUs paid\n    - `item_sold_cnt`: Number of items sold\n    - `product_view`: Number of product views\n    - `product_click`: Number of product clicks\n    - `live_pay_order_ucnt`: Number of unique users who placed live orders\n    - `live_ctr`: Live Click-Through Rate (CTR)\n    - `live_co`: Live Conversion Rate (CO)\n    - `live_like_cnt`: Number of live likes\n    - `live_comment_cnt`: Number of live comments\n    - `live_show_cnt`: Number of live sessions\n    - `live_watch_cnt`: Number of live viewers\n\n### Notes:\n- This API is only applicable to TikTok Shop creator accounts.\n- Data is split by natural days during the live sessions.\n\n### Parameters:\n- cookie: User Cookie string for authentication\n- start_date: Query start date in the format `...",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Creator-API/get_live_overview_api_v1_tiktok_creator_get_live_analytics_summary_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/creator/get_live_analytics_summary",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

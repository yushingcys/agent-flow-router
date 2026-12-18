// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Creator: Get Creator Account Overview",
        summary: "Get Creator Account Overview",
        description:
            "### Purpose:\n- Retrieve performance overview of a TikTok Shop creator account within a specified date range, including metrics like revenue, exposure, clicks, and orders.\n- By default, it aggregates data from the month of `start_date` (e.g., if `start_date` is 2025-04-01, it retrieves data for the entire month of April).\n\n### Notes:\n- This API is only applicable to TikTok accounts that have TikTok Shop enabled.\n- Data is segmented by time granularity (daily/monthly), and can be used for performance analysis or trend monitoring.\n\n### Parameters:\n- cookie: User cookie string for authentication\n- start_date: Query start date in 'MM-DD-YYYY' format, e.g. '04-01-2025'\n- proxy: Optional HTTP proxy address. Leave empty if not needed.\n    - Example format: `http://username:password@host:port`\n\n### Response:\n- `segments`: List of data segments, each containing:\n  - `time_selector`: Time settings for the segment, including period, timestamp range, timezone, and locale\n  - `timed_stats`: Daily or interval-based statistics, including:\n    - `live_revenue.amount`: Revenue from livestream sales\n    - `video_revenue.amount`: Revenue from video sales\n    - `revenue.amount`: Total revenue (live + video)\n    - `base_revenue.amount`: Base revenue\n    - `commission_estimated.amount`: Estimated commission\n    - `alc_base_revenue.amount`: Base revenue under ALC model\n    - `overall_item_sold_cnt`: Total items sold\n    - `product_show_cnt`: Product exposure count\n    - `product_click_cnt`: Produ...",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Creator-API/get_account_insights_overview_api_v1_tiktok_creator_get_account_insights_overview_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/creator/get_account_insights_overview",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

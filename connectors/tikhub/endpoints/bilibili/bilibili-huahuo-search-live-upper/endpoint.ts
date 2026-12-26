// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Search live creators",
        summary: "Search live creators",
        description:
            "### Purpose:\n- Search live creators for branded-content or live-commerce collaborations.\n- Filter by creator attributes, audience demographics, live categories,\n  performance, guild, primary commerce category, and GMV.\n\n### Parameters:\n- `is_brand_live`: Live mode. Use `1` for branded-content live streams and\n  `0` for commerce live streams.\n- Branded-content mode supports popularity peak, hourly viewers, hourly\n  comments, guild, and onboarding-status filters.\n- Commerce mode supports primary category and 90-day GMV filters.\n- `page`: One-based page number. Each page contains 20 records.\n\n### Returns:\n- `total_count`: Total number of matching creators.\n- `data`: Creator records containing profile, audience, live performance,\n  and collaboration-capability metrics.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/search_live_upper_api_v1_bilibili_huahuo_search_live_upper_post",
        categories: ["bilibili"],
    },
    request: {
        method: "POST",
        path: "/api/v1/bilibili/huahuo/search_live_upper",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});

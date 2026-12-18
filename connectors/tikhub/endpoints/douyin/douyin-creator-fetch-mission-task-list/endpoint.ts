// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Creator: Get mission task list",
        summary: "Get mission task list",
        description:
            '### Purpose:\n- Get mission task list from Douyin Creator platform\n- Supports multiple filtering conditions including industry classification, payment type, platform channel, etc.\n\n### Important Parameter Usage Guidelines:\n#### Industry Classification Combination Rules:\n- **industry_lv1=-1 (All)**: When selecting all primary industries, industry_lv2 parameter will be ignored, no need to set\n- **industry_lv1=specific value**: When selecting specific primary industry, can be combined with industry_lv2 for secondary filtering\n    - industry_lv2=-1: All secondary categories under the primary industry\n    - industry_lv2=specific value: Specific secondary category under the primary industry\n\n#### Optional Parameters (No need to pass when selecting "All"):\n- **platform_channel**: Not passing means all platform channels\n- **pay_type**: Not passing means all payment types\n- **greater_than_cost_progress**: Not passing means no cost progress restriction\n- **publish_time_start**: Not passing means no publish time restriction\n- **quick_selector_scene**: Not passing means no quick filtering\n- **keyword**: Not passing means no keyword search\n\n### Parameter Details:\n- cursor: Cursor for pagination, 0 for first page\n- limit: Number of tasks per page, recommended 24\n- mission_type: Mission type, usually 1\n- tab_scene: Scene type\n    - 1: Submittable (tasks that can be submitted directly)\n    - 2: Registrable (tasks that require registration and approval)\n    - 3: Product Review (product eval...',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Creator-API/fetch_mission_task_list_api_v1_douyin_creator_fetch_mission_task_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/creator/fetch_mission_task_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

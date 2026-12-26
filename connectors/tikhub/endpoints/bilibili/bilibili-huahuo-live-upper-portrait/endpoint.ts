// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get live creator profile",
        summary: "Get live creator profile",
        description:
            "### Purpose:\n- Retrieve a creator's live-streaming profile for evaluating branded-live\n  collaboration capabilities.\n\n### Parameters:\n- `mcn_id`: Required MCN organization ID, available from marketplace\n  results or `upper_base_info`.\n- `upper_mid`: Optional creator UID used to narrow the target creator.\n\n### Returns:\n- Creator profile, live performance, audience size, engagement metrics,\n  live tags, and collaboration-capability information.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/live_upper_portrait_api_v1_bilibili_huahuo_live_upper_portrait_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/live_upper_portrait",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});

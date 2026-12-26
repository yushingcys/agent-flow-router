// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get creator unavailable dates",
        summary: "Get creator unavailable dates",
        description:
            "### Purpose:\n- Check a creator's unavailable dates when planning a collaboration schedule.\n\n### Parameters:\n- `mid`: Required creator UID.\n\n### Returns:\n- Occupied or unavailable dates and related schedule information.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/upper_busy_time_api_v1_bilibili_huahuo_upper_busy_time_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/huahuo/upper_busy_time" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});

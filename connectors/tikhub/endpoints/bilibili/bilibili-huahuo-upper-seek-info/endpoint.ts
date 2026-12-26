// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get creator inquiry settings",
        summary: "Get creator inquiry settings",
        description:
            "### Purpose:\n- Query the collaboration inquiry types and capability settings available\n  for a creator.\n\n### Parameters:\n- `mid`: Required creator UID.\n\n### Returns:\n- Inquiry status, supported collaboration types, and related settings.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/upper_seek_info_api_v1_bilibili_huahuo_upper_seek_info_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/huahuo/upper_seek_info" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});

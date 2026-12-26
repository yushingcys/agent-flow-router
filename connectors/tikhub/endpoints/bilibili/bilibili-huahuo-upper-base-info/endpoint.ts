// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get creator basic information",
        summary: "Get creator basic information",
        description:
            "### Purpose:\n- Retrieve a creator's basic identity and supported collaboration formats.\n\n### Parameters:\n- `mid`: Required creator UID.\n\n### Returns:\n- UID, nickname, avatar, MCN organization, and supported collaboration\n  types in `state_types`.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/upper_base_info_api_v1_bilibili_huahuo_upper_base_info_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/huahuo/upper_base_info" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});

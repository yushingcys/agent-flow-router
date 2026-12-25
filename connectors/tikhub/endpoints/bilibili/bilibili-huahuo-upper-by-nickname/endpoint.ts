// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Find creators by nickname",
        summary: "Find creators by nickname",
        description:
            "### Purpose:\n- Find creators by full or partial nickname and resolve their UID and basic profile.\n\n### Parameters:\n- `nickname`: Required creator nickname or nickname fragment.\n\n### Returns:\n- Matching creators with UID, nickname, avatar, and basic account information.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/upper_by_nickname_api_v1_bilibili_huahuo_upper_by_nickname_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/upper_by_nickname",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});

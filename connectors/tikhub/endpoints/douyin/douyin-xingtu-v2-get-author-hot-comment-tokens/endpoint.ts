// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Author Hot Comment Tokens",
        summary: "Get Author Hot Comment Tokens",
        description:
            "### Purpose:\n- Get creator/author hot comment tokens/keywords\n- Price: 0.002$ / time\n### Parameters:\n- author_id: Creator/author ID\n- num: Number of hot tokens, default 10\n- without_emoji: Whether to exclude emoji, default True\n### Return:\n- Creator hot comment tokens data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_author_hot_comment_tokens_api_v1_douyin_xingtu_v2_get_author_hot_comment_tokens_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_author_hot_comment_tokens",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

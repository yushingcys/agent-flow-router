// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web V2: Get post comment replies",
        summary: "Get post comment replies",
        description:
            '### Purpose:\n- Get replies to a post comment (second-level comments)\n\n### Parameters:\n\n#### Required:\n**continuation_token** (string)\n- **Purpose**: Reply continuation token\n- **How to get**: Extract `reply_continuation_token` from post comment response\n\n#### Optional:\n**language_code** (string, optional) - Language code, default `"zh-CN"`\n\n**country_code** (string, optional) - Country code, default `"US"`\n\n**need_format** (bool, optional) - Whether to format data, default `true`\n\n### Usage Flow:\n1. Get post comments via `/get_post_comments`\n2. Extract `reply_continuation_token` from a comment with replies\n3. Pass it as `continuation_token` to this endpoint\n4. Use returned `continuation_token` for more replies\n\n### Returns (need_format=true):\n- comments: Reply comments list\n- continuation_token: Next page token (if more replies)',
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_post_comment_replies_api_v1_youtube_web_v2_get_post_comment_replies_get",
        categories: ["youtube"],
    },
    request: {
        method: "GET",
        path: "/api/v1/youtube/web_v2/get_post_comment_replies",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web V2: Get video sub comments",
        summary: "Get video sub comments",
        description:
            '### Purpose:\n- Get video second-level comment replies\n\n### Parameters:\n\n#### Required:\n**continuation_token** (string)\n- **Purpose**: Reply continuation token from first-level comment\n- **How to get**: Extract `reply_continuation_token` from the first-level comment response\n\n#### Optional:\n**language_code** (string, optional)\n- **Purpose**: Language preference for comments\n- **Default**: `"zh-CN"`\n\n**country_code** (string, optional)\n- **Purpose**: Region code\n- **Default**: `"US"`\n\n**need_format** (boolean, optional)\n- **Purpose**: Whether to return cleaned simplified data\n- **Default**: `true`\n\n### Returns:\n- `replies`: List of reply comments\n- `continuation_token`: Next page token (if more replies available)\n\n### Usage flow:\n1. Get first-level comments via `get_video_comments`\n2. Extract `reply_continuation_token` from a comment that has replies\n3. Pass it as `continuation_token` to this endpoint\n4. For more replies, use the returned `continuation_token`',
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_video_comment_replies_api_v1_youtube_web_v2_get_video_comment_replies_get",
        categories: ["youtube"],
    },
    request: {
        method: "GET",
        path: "/api/v1/youtube/web_v2/get_video_comment_replies",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

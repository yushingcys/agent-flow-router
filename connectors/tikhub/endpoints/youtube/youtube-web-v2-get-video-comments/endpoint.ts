// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web V2: Get video comments",
        summary: "Get video comments",
        description:
            '### Purpose:\n- Get YouTube video first-level comments\n\n### Parameters:\n\n#### 📌 Required:\n**video_id** (string)\n- **Purpose**: Video ID\n- **Format**: YouTube video ID string\n- **Example**: `"oaSNBz4qMQY"`\n- **How to get**: Extract from URL `https://www.youtube.com/watch?v=oaSNBz4qMQY`\n\n#### ⚙️ Optional:\n**language_code** (string, optional)\n- **Purpose**: Set language preference for comments\n- **Default**: `"zh-CN"`\n- **Values**: `"zh-CN"`, `"en-US"`, `"ja-JP"`, `"ko-KR"`, etc.\n\n**country_code** (string, optional)\n- **Purpose**: Set region code\n- **Default**: `"US"`\n- **Values**: `"US"`, `"JP"`, `"GB"`, etc.\n\n**sort_by** (string, optional)\n- **Purpose**: Comment sorting method\n- **Default**: `"top"`\n- **Values**:\n  - `"top"` - Top comments (sorted by likes)\n  - `"newest"` - Newest comments (sorted by time)\n\n**continuation_token** (string, optional)\n- **Purpose**: Pagination token for next page\n- **Default**: `null`\n- **How to get**: Extract from previous response\n\n**need_format** (boolean, optional)\n- **Purpose**: Whether to return cleaned simplified data\n- **Default**: `true`\n- **Values**:\n  - `false` - Return raw complete data\n  - `true` - Return cleaned simplified data (recommended, default)\n\n### Response Structure (need_format=true):\n```json\n{\n  "comments": [\n    {\n      "comment_id": "UgzRDoUJAvDNn5_8i8p4AaABAg",\n      "content": "Comment text content",\n      "published_time": "1 day ago",\n      "reply_level": 0,\n      "like_count": "2",\n      "like_count_a11y": "2 lik...',
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_video_comments_api_v1_youtube_web_v2_get_video_comments_get",
        categories: ["youtube"],
    },
    request: {
        method: "GET",
        path: "/api/v1/youtube/web_v2/get_video_comments",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

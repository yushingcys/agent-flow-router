// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web V2: Get channel description",
        summary: "Get channel description",
        description:
            '### Purpose:\n- Get YouTube channel description information (subscribers, videos, views, creation date, social links, etc.)\n\n### Important - Two requests required for complete data:\n- **First request** (with channel_id): Returns basic info (title, description, subscribers, videos, avatar, banner, etc.)\n- **Second request** (with continuation_token): Returns advanced info (**creation date, social media links, country, view count**, etc.)\n\n### How to get channel_id:\n- If you only have channel URL (e.g., `https://www.youtube.com/@CozyCraftYT`), call **get_channel_id** endpoint first\n- It will return channel_id like `UCeu6U67OzJhV1KwBansH3Dg`\n\n### Parameters:\n\n#### 📌 Required (choose one):\n**channel_id** (string)\n- **Purpose**: Channel ID for first request to get basic channel info\n- **Format**: Usually starts with `UC`, 24 characters\n- **Example**: `"UCeu6U67OzJhV1KwBansH3Dg"`\n- **How to get**: Call **get_channel_id** endpoint with channel URL\n\n**continuation_token** (string)\n- **Purpose**: Pagination token for second request to get advanced info\n- **How to get**: Get `continuation_token` field from first request response\n- **Note**: Must provide either `channel_id` or `continuation_token`\n\n#### ⚙️ Optional:\n**language_code** (string, optional)\n- **Purpose**: Set language preference\n- **Default**: `"zh-CN"`\n- **Values**: `"zh-CN"`, `"en-US"`, `"ja-JP"`, `"ko-KR"`, etc.\n\n**country_code** (string, optional)\n- **Purpose**: Set region code\n- **Default**: `"US"`\n- **Values**: `"US...',
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_channel_description_api_v1_youtube_web_v2_get_channel_description_get",
        categories: ["youtube"],
    },
    request: {
        method: "GET",
        path: "/api/v1/youtube/web_v2/get_channel_description",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

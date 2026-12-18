// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web V2: Get channel videos",
        summary: "Get channel videos",
        description:
            '### Purpose:\n- Get YouTube channel video list\n- Supports pagination via continuation_token\n\n### Parameters:\n\n#### 📌 Required:\n**channel_id** (string)\n- **Purpose**: Channel ID\n- **How to get**:\n  - Extract from channel URL, e.g., `https://www.youtube.com/channel/UCJHBJ7F-nAIlMGolm0Hu4vg`\n  - Or visit the channel page to get the real channel ID from `@username` format URLs\n- **Example**: `"UCJHBJ7F-nAIlMGolm0Hu4vg"`\n\n#### ⚙️ Optional:\n**language_code** (string, optional)\n- **Purpose**: Set language preference\n- **Default**: `"zh-CN"`\n- **Values**: `"zh-CN"`, `"en-US"`, `"ja-JP"`, `"ko-KR"`, etc.\n\n**country_code** (string, optional)\n- **Purpose**: Set region code\n- **Default**: `"US"`\n- **Values**: `"US"`, `"JP"`, `"GB"`, etc.\n\n**continuation_token** (string, optional)\n- **Purpose**: Pagination token for next page\n- **How to get**: Extract from previous response\n- **First request**: Omit or set to `null`\n\n**need_format** (boolean, optional)\n- **Purpose**: Whether to return cleaned simplified data\n- **Default**: `true`\n- **Values**:\n  - `false` - Return raw complete data\n  - `true` - Return cleaned simplified data (recommended, default)\n\n### Response Structure (need_format=true):\n```json\n{\n  "channel": {\n    "id": "UCJHBJ7F-nAIlMGolm0Hu4vg",\n    "name": "Maizen",\n    "description": "Thank you very much for watching our videos...",\n    "handle_url": "http://www.youtube.com/@maizenofficial",\n    "avatar": "https://yt3.googleusercontent.com/...=s900-...",\n    "url": "https://ww...',
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_channel_videos_api_v1_youtube_web_v2_get_channel_videos_get",
        categories: ["youtube"],
    },
    request: {
        method: "GET",
        path: "/api/v1/youtube/web_v2/get_channel_videos",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

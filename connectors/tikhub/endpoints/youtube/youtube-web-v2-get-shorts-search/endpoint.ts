// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub YouTube Web V2: Shorts search (raw data, recommend V2)",
        summary: "Shorts search (raw data, recommend V2)",
        description:
            "### Purpose:\n- YouTube Shorts specialized search using native YouTube API\n\n### Features:\n- 🎬 Specialized search for YouTube Shorts (<60 seconds)\n- 🔍 Support for multiple filter conditions and sorting options\n- 📱 Optimized for mobile short-form content\n- ⚡ Smart filtering: First request may return mixed content (long+short videos), automatically filters long videos by default\n\n### Important - YouTube Shorts Search Mechanism:\nAccording to YouTube's search logic, Shorts search has these characteristics:\n1. **First request** (no continuation_token): May return mixed content (some long videos + some short videos)\n2. **Subsequent requests** (with continuation_token): Returns only pure Shorts content\n3. **Solutions**:\n   - Solution A: Use `filter_mixed_content=true` (default) to automatically filter long videos\n   - Solution B: Use continuation_token from first response for second request to get pure Shorts\n   - Solution C: Set `filter_mixed_content=false` to get original mixed content\n\n### Parameters:\n- **search_query**: Search keyword\n- **language_code**: Language code (zh-CN for Chinese, en-US for English)\n- **country_code**: Country code affecting regional relevance\n- **time_zone**: Time zone (e.g., America/Los_Angeles, Asia/Shanghai)\n- **filter_mixed_content**: Whether to filter long videos from mixed content (default true)\n\n### Shorts-specific Filters:\n#### Upload Time (upload_time):\n- `hour`: Shorts uploaded in the past hour\n- `today`: Shorts uploaded today\n- `week`: Sh...",
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_shorts_search_api_v1_youtube_web_v2_get_shorts_search_get",
        categories: ["youtube"],
    },
    request: {
        method: "GET",
        path: "/api/v1/youtube/web_v2/get_shorts_search",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

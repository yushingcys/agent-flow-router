// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Search user posts",
        summary: "Search user posts",
        description:
            "### Purpose:\n- Search for content containing specific keywords in a specified user's posts.\n### Parameters:\n- uid: User ID (required)\n- q: Search keyword (optional, empty string means search all content)\n- page: Page number, starts from 1 (default 1)\n- starttime: Start timestamp (optional, Unix timestamp format)\n- endtime: End timestamp (optional, Unix timestamp format)\n- hasori: Include original posts (default 1 include)\n- hasret: Include retweets (default 1 include)\n- hastext: Include text posts (default 1 include)\n- haspic: Include image posts (default 1 include)\n- hasvideo: Include video posts (default 1 include)\n- hasmusic: Include music posts (default 1 include)\n### Return:\n- Search result list, including post content, author info, interaction data\n### Note:\n- Search results affected by user privacy settings\n- Timestamp parameters use Unix timestamp format",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/search_user_posts_api_v1_weibo_web_v2_search_user_posts_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/web_v2/search_user_posts" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

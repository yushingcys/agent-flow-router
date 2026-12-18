// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub TikTok Web: Get AI-generated article of a single video",
        summary: "Get AI-generated article of a single video",
        description:
            "### Purpose:\n- Get the AI-generated article and content overview that TikTok generates from the video content\n- Useful for content analysis, topic research and SEO keyword mining\n### Parameters:\n- itemId: Video id\n### Return:\n- The `itemCustomTDK` field contains:\n  - `title`: AI-generated title\n  - `desc`: AI-generated content overview (summary)\n  - `keywords`: AI-extracted keyword list\n  - `article`: AI-generated article body based on the video content\n### Note:\n- Not every video has AI-generated content. If a video has none, the `itemCustomTDK` field is absent from the response.\n- Some videos only have `title`/`desc`/`keywords`, with `article` being an empty string.\n- The language of the article is determined by the video itself and is not affected by request parameters.",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_post_ai_article_api_v1_tiktok_web_fetch_post_ai_article_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/web/fetch_post_ai_article",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

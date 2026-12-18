// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web: Search channel",
        summary: "Search channel",
        description:
            "### Purpose:\n- Search channel.\n### Parameters:\n- search_query: Search keyword.\n- language_code: Language code, default is en.\n- country_code: Country code, default is us.\n- continuation_token: Token to continue fetching search results. Default is None.\n### Returns:\n- Search results.",
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-API/search_channel_api_v1_youtube_web_search_channel_get",
        categories: ["youtube"],
    },
    request: { method: "GET", path: "/api/v1/youtube/web/search_channel" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web: Search video",
        summary: "Search video",
        description:
            "### Purpose:\n- Search video.\n### Parameters:\n- search_query: Search keyword.\n- language_code: Language code, default is en.\n- order_by: Order by, default is this_month, optional values are this_week, this_month, this_year, last_hour, today.\n- country_code: Country code, default is us.\n- continuation_token: Token to continue fetching search results. Default is None.\n### Returns:\n- Search results.",
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-API/search_video_api_v1_youtube_web_search_video_get",
        categories: ["youtube"],
    },
    request: { method: "GET", path: "/api/v1/youtube/web/search_video" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

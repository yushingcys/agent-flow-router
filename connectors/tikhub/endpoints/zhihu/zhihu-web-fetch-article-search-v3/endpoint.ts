// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu Article Search V3",
        summary: "Get Zhihu Article Search V3",
        description:
            "### Purpose:\n- Get Zhihu Article Search V3\n### Parameters:\n- keyword: Search Keywords\n- offset: Offset\n- limit: Number of articles per page\n- show_all_topics: Show all topics\n    - 0 Do not show topics\n    - 1 Show topics\n- search_source: Search Source\n    - Filter parameter takes effect\n    - Normal is normal result\n- search_hash_id: Search Hash ID, used to filter duplicate search results\n- vertical: Empty unlimited type\n    - answer only see answers\n    - article only see articles\n    - zvideo only see videos\n- sort: Empty comprehensive sorting\n    - upvoted_count most upvoted\n    - created_time latest release\n- time_interval: Time interval\n    - Empty unlimited time\n    - a_day within a day\n    - a_week within a week\n    - a_month within a month\n    - three_months within three months\n    - half_a_year within half a year\n    - a_year within a year\n- vertical_info: Vertical information\n    - 0,0,0,0,0,0,0,0,0,0,0,0 unlimited type, do not set do not fill\n### Returns:\n- Zhihu Article Search V3",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_article_search_v3_api_v1_zhihu_web_fetch_article_search_v3_get",
        categories: ["zhihu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/zhihu/web/fetch_article_search_v3",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

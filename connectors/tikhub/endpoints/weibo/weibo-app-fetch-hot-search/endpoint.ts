// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo App: Get hot search",
        summary: "Get hot search",
        description:
            "### Purpose:\n- Get Weibo hot search ranking, supports multiple categories.\n### Parameters:\n- category: Hot search category\n    - mineband: My hot search\n    - realtimehot: Realtime hot search (default)\n    - social: Social hot search\n    - fun: Entertainment hot search\n    - technologynav: Technology hot search\n    - lifenav: Life hot search\n    - region: Local hot search (use region_name to specify city)\n    - sportnav: Sports hot search\n    - gamenav: ACG hot search\n- page: Page number, starts from 1 (default 1)\n- count: Items per page, default 20, max 50\n- region_name: City name for local hot search, only effective when category=region, default Beijing\n### Return:\n- Hot search ranking data, including search terms, popularity, etc.\n### Note:\n- Hot search ranking updates in real-time",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-App-API/fetch_hot_search_api_v1_weibo_app_fetch_hot_search_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/app/fetch_hot_search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

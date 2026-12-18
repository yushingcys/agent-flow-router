// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: User search",
        summary: "User search",
        description:
            "### Purpose:\n- Search Weibo users with multiple filter options.\n### Parameters:\n- query: Search keyword (optional)\n- page: Page number (default 1)\n- region: Region code from /fetch_city_list (optional)\n- auth: Auth type org_vip/per_vip/ord (optional)\n- gender: Gender man/women (optional)\n- age: Age bucket 18y/22y/29y/39y/40y (optional)\n- nickname: Nickname filter (optional)\n- tag: Tag filter (optional)\n- school: School filter (optional)\n- work: Company filter (optional)\n### Return:\n- User list with uid, nickname, avatar, fans count, profile URL\n### Note:\n- Too many filters may result in no results",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_user_search_api_v1_weibo_web_v2_fetch_user_search_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/web_v2/fetch_user_search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

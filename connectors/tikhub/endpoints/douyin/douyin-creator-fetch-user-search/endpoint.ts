// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Creator: Search users",
        summary: "Search users",
        description:
            '### Purpose:\n- Search Douyin users by Douyin ID or nickname\n### Parameters:\n- user_name: Username (supports Douyin ID and nickname)\n    - Douyin ID: e.g., "rmrbxmt"\n    - Nickname: e.g., "Y", "人民日报"\n### Return:\n- Returns up to 20 matching user information\n- Contains basic user info like avatar, nickname, Douyin ID, etc.',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Creator-API/fetch_user_search_api_v1_douyin_creator_fetch_user_search_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/creator/fetch_user_search",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

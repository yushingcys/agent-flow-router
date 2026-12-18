// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Get Weibo user posts",
        summary: "Get Weibo user posts",
        description:
            "### Purpose:\n- Get the list of posts published by specified user, support pagination and multiple data detail levels.\n### Parameters:\n- uid: User ID (required)\n- page: Page number, starts from 1 (default 1)\n- feature: Data feature value (default 0)\n    - 0: Return 10 basic posts\n    - 1: Return 20 extended posts\n    - 2: Return 20 image-related posts\n    - 3: Return 20 complete posts\n- since_id: Pagination identifier for next page\n### Return:\n- Post list data, including post content, images, videos, etc.\n- Contains since_id field for pagination\n### Note:\n- feature=0 has best performance, feature=3 has most complete data",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_user_posts_api_v1_weibo_web_v2_fetch_user_posts_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/web_v2/fetch_user_posts" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

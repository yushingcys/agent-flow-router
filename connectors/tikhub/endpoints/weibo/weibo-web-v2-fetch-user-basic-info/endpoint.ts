// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Get user basic information",
        summary: "Get user basic information",
        description:
            "### Purpose:\n- Get basic information of Weibo users (lightweight API).\n### Parameters:\n- uid: User ID (required)\n### Return:\n- User basic info, including user ID, username, avatar, bio, verification\n### Note:\n- Compared to fetch_user_info, this API returns less data with faster response\n- Suitable for batch user info retrieval and user card display",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_user_basic_info_api_v1_weibo_web_v2_fetch_user_basic_info_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/web_v2/fetch_user_basic_info",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

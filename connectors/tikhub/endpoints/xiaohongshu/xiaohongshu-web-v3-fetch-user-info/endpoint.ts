// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu Web V3: Fetch user info",
        summary: "Fetch user info",
        description:
            "### Purpose:\n- Get user public profile\n### API Priority:\n- Xiaohongshu API priority: `App V2` > `App` > `Web V3 (this)` > `Web V2` > `Web`\n### Parameters:\n- user_id: User ID\n### Return:\n- User info",
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-Web-V3-API/fetch_user_info_api_v1_xiaohongshu_web_v3_fetch_user_info_get",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/xiaohongshu/web_v3/fetch_user_info",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});

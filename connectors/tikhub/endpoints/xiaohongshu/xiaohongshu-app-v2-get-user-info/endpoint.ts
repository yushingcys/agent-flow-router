// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu App V2: Get user info",
        summary: "Get user info",
        description:
            '### Purpose:\n- Get detailed info of a specified user\n### ⚠️ Notice (Important):\n- Make sure the `user_id` you pass is correct and valid. If a wrong or non-existent user ID is passed, the endpoint will still respond normally, but the `data` field will contain a "service error" message from Xiaohongshu official.\n- Since the request has actually been sent and returned successfully, such requests **will still be billed as normal**. Please validate the user ID before calling.\n### Parameters:\n- user_id: User ID, e.g. "61b46d790000000010008153"\n- share_text: Xiaohongshu sharing link, supports APP and Web sharing links, including `xiaohongshu.com` full links, `xhslink.com` and `xhslink.cn` short links\n- Prefer to use `user_id`, if not, use `share_text`, one of the two parameters is required, if both are carried, `user_id` shall prevail.\n### Return:\n- User detailed info, including nickname, avatar, bio, follower count, following count, note count, etc.',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-App-V2-API/get_user_info_api_v1_xiaohongshu_app_v2_get_user_info_get",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/xiaohongshu/app_v2/get_user_info",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin DouPlus: Get user homepage posts",
        summary: "Get user homepage posts",
        description:
            "### Purpose:\n- Get a user's homepage works (concise endpoint, cursor pagination)\n### Parameters:\n- sec_uid: User sec_uid (required)\n- cursor: Pagination cursor (string), \"0\" for first page, then pass the cursor from the previous response\n- count: Page size, default 10\n### Return:\n- User's works list plus pagination info",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-DouPlus-API/fetch_user_posts_api_v1_douyin_douplus_fetch_user_posts_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/douplus/fetch_user_posts",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

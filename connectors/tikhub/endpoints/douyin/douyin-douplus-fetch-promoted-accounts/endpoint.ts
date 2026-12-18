// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin DouPlus: Get promoted accounts",
        summary: "Get promoted accounts",
        description:
            "### Purpose:\n- Get the list of Douyin accounts that have been promoted (have orders) under the current DOU+ account, with cursor pagination\n- **Requires a valid www.douyin.com web Cookie**\n### Parameters:\n- cookie: User's www.douyin.com web Cookie (required)\n- limit: Number of accounts per page, default 20\n- cursor: Pagination cursor, empty for first page, then pass the `sortID` value from the previous response\n### Return:\n- List of promoted accounts (nickname, sec_uid, etc.)",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-DouPlus-API/fetch_promoted_accounts_api_v1_douyin_douplus_fetch_promoted_accounts_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/douplus/fetch_promoted_accounts",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

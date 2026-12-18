// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Billboard: Fetch account search list",
        summary: "Fetch account search list",
        description:
            "### Purpose:\n- Get the search username or Douyin number\n### Parameters:\n- keyword: Search username or Douyin number\n- cursor: Cursor, default empty\n### Return:\n- Search result",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Billboard-API/fetch_hot_account_search_list_api_v1_douyin_billboard_fetch_hot_account_search_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/billboard/fetch_hot_account_search_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

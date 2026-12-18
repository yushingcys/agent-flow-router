// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo App: Get user articles",
        summary: "Get user articles",
        description:
            "### Purpose:\n- Get the article list published by specified user.\n### Parameters:\n- uid: User ID (required)\n- since_id: Pagination cursor, don't pass for first request, use returned since_id for subsequent requests\n### Return:\n- User article list data\n### Note:\n- If user has not published any articles, returns empty list\n- Uses cursor pagination (since_id), not page numbers",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-App-API/fetch_user_articles_api_v1_weibo_app_fetch_user_articles_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/app/fetch_user_articles" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

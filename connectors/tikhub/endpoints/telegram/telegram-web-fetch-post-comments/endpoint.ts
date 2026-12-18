// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Telegram Web: 帖子评论/讨论/Post comments",
        summary: "帖子评论/讨论/Post comments",
        description:
            "### Purpose:\n- Fetch comments of a channel post from its **linked discussion group**.\n\n### Parameters:\n- channel: Channel username; post_id: Post ID; limit: number of comments (1-100).\n\n### Return:\n- Comment list; empty when the channel has comments disabled / no linked discussion group.\n- Returns `mtproto_required = true` with a hint when the MTProto backend is not enabled.",
        docsUrl:
            "https://api.tikhub.io/#/Telegram-Web-API/fetch_post_comments_api_v1_telegram_web_fetch_post_comments_get",
        categories: ["telegram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/telegram/web/fetch_post_comments",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

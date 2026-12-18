// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Telegram Web: Get single post",
        summary: "Get single post",
        description:
            "### Purpose:\n- Get a single public-channel post (parsed from the t.me embed view).\n\n### Parameters:\n- channel: Channel username (required).\n- post_id: Post ID (required, auto-incremented integer within the channel).\n\n### Return:\n- A single post object (same structure as a `messages` element in fetch_channel_posts).",
        docsUrl:
            "https://api.tikhub.io/#/Telegram-Web-API/fetch_post_detail_api_v1_telegram_web_fetch_post_detail_get",
        categories: ["telegram"],
    },
    request: { method: "GET", path: "/api/v1/telegram/web/fetch_post_detail" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

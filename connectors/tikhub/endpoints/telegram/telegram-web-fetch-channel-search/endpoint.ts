// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Telegram Web: Search posts in a channel",
        summary: "Search posts in a channel",
        description:
            '### Purpose:\n- Search posts in a channel by keyword (case-insensitive).\n- Uses Telegram\'s server-side search over the full channel history when the MTProto backend\n  is enabled (`data.backend = "mtproto"`); otherwise falls back to best-effort local filtering\n  over recent history (`data.backend = "web"`).\n\n### Parameters:\n- channel: Channel username (required).\n- query: Keyword (required).\n- limit: Number of hits (1-100, default 20).',
        docsUrl:
            "https://api.tikhub.io/#/Telegram-Web-API/fetch_channel_search_api_v1_telegram_web_fetch_channel_search_get",
        categories: ["telegram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/telegram/web/fetch_channel_search",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

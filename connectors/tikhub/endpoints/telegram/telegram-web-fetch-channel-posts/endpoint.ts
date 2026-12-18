// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Telegram Web: Get channel posts (paginated)",
        summary: "Get channel posts (paginated)",
        description:
            "### Purpose:\n- Fetch a public channel's recent posts (text, photos, videos, forwards, replies, link previews, reactions, views, time).\n\n### Parameters:\n- channel: Channel username (required).\n- limit: Number of posts (1-100, default 20; when >20 the server automatically pages toward older posts).\n- before: Pagination cursor — fetch older posts, pass `data.pagination.before_cursor` from the previous page.\n- after: Pagination cursor — fetch newer posts, pass `data.pagination.after_cursor` from the previous page.\n\n### Return:\n- `channel_info` (same structure as fetch_channel_info), `messages` array and a `pagination` cursor object.\n- Media direct links (cdn4.telesco.pe) are signed and expire — download / re-host them promptly.",
        docsUrl:
            "https://api.tikhub.io/#/Telegram-Web-API/fetch_channel_posts_api_v1_telegram_web_fetch_channel_posts_get",
        categories: ["telegram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/telegram/web/fetch_channel_posts",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

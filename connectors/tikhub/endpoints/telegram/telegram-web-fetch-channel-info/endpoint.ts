// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Telegram Web: Get channel info",
        summary: "Get channel info",
        description:
            "### Purpose:\n- Get public Telegram channel metadata: title, description, avatar, subscriber count, verified badge and media counters.\n- Data comes from the public t.me preview page, no login required.\n\n### Parameters:\n- channel: Channel username (accepts `durov` / `@durov` / `https://t.me/durov`, normalized automatically).\n\n### Return:\n- `username` / `title` / `verified` / `description` / `photo` / `subscribers` / `counters`.\n- Returns `exists = false` when the channel does not exist or is not public; `preview_available = false` when the channel disabled web preview.",
        docsUrl:
            "https://api.tikhub.io/#/Telegram-Web-API/fetch_channel_info_api_v1_telegram_web_fetch_channel_info_get",
        categories: ["telegram"],
    },
    request: { method: "GET", path: "/api/v1/telegram/web/fetch_channel_info" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

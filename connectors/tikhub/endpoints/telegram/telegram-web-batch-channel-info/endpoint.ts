// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Telegram Web: Batch channel info",
        summary: "Batch channel info",
        description:
            "### Purpose:\n- Fetch basic info (title/description/avatar/subscribers/verified) for multiple public channels concurrently.\n\n### Parameters:\n- channels: Comma-separated channel usernames, up to 20 per request.\n\n### Return:\n- `data.results`: one `{channel, ok, info|error}` entry per channel.",
        docsUrl:
            "https://api.tikhub.io/#/Telegram-Web-API/batch_channel_info_api_v1_telegram_web_batch_channel_info_get",
        categories: ["telegram"],
    },
    request: { method: "GET", path: "/api/v1/telegram/web/batch_channel_info" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});

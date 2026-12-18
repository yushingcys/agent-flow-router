// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Telegram Web: Similar channels",
        summary: "Similar channels",
        description:
            '### Purpose:\n- Get Telegram\'s official "similar channels" recommendations (for channel discovery).\n\n### Parameters:\n- channel: Channel username.\n\n### Return:\n- List of similar channels (title/username/subscribers, etc.).\n- Returns `mtproto_required = true` with a hint when the MTProto backend is not enabled.',
        docsUrl:
            "https://api.tikhub.io/#/Telegram-Web-API/fetch_similar_channels_api_v1_telegram_web_fetch_similar_channels_get",
        categories: ["telegram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/telegram/web/fetch_similar_channels",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Twitch Channel Videos",
        summary:
            "List a Twitch channel's past broadcasts, highlights and uploads by login, newest first.",
        description:
            "List a Twitch channel's past broadcasts, highlights and uploads by login, newest first. Get up to 100 videos per page with views, duration, game, broadcaster and video creator.",
        docsUrl: "https://getanyapi.com/api/twitch/channel-videos",
        categories: ["twitch"],
    },
    endpoint: "/twitch.channel_videos",
    request: { method: "POST", path: "/v1/run/twitch.channel_videos" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});

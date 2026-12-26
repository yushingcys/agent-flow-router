// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI YouTube Channel Playlists",
        summary:
            "List a YouTube channel's playlists by handle or channel ID with cursor pagination (title, video count, thumbnail).",
        description:
            "List a YouTube channel's playlists by handle or channel ID with cursor pagination (title, video count, thumbnail).",
        docsUrl: "https://getanyapi.com/api/youtube/channel-playlists",
        categories: ["youtube"],
        notes: ["Send at least one of: handle, channelId."],
    },
    endpoint: "/youtube.channel_playlists",
    request: { method: "POST", path: "/v1/run/youtube.channel_playlists" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.0012 },
            label: "pages",
        },
        estimate: ({ data }) => ({
            counts: { PAGE: data.input.body.pages ?? 1 },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                PAGE: utils.json.optionalNum(data.output, "$.costUsd") === 0
                    ? 0
                    : (data.input.body.pages ?? 1),
            },
        }),
    },
});

// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI YouTube Channel Videos",
        summary:
            "List the regular videos on a YouTube channel's Videos tab by handle or channel ID, with cursor pagination (title, views, length, publish time).",
        description:
            "List the regular videos on a YouTube channel's Videos tab by handle or channel ID, with cursor pagination (title, views, length, publish time). Shorts are not included; use youtube.channel_shorts for them and youtube.channel_lives for live streams.",
        docsUrl: "https://getanyapi.com/api/youtube/channel-videos",
        categories: ["youtube"],
        notes: ["Send at least one of: handle, channelId."],
    },
    endpoint: "/youtube.channel_videos",
    request: { method: "POST", path: "/v1/run/youtube.channel_videos" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00025 },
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

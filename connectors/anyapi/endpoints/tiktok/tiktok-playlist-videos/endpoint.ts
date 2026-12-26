// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Playlist Videos",
        summary:
            "List the videos inside one TikTok playlist by playlist URL or id, in playlist order, with view, like and comment counts.",
        description:
            "List the videos inside one TikTok playlist by playlist URL or id, in playlist order, with view, like and comment counts.",
        docsUrl: "https://getanyapi.com/api/tiktok/playlist-videos",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.playlist_videos",
    request: { method: "POST", path: "/v1/run/tiktok.playlist_videos" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00115 },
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

// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Song Videos",
        summary:
            "List TikTok videos that use a given song or sound (with descriptions, authors, and engagement stats).",
        description:
            "List TikTok videos that use a given song or sound (with descriptions, authors, and engagement stats).",
        docsUrl: "https://getanyapi.com/api/tiktok/song-videos",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.song_videos",
    request: { method: "POST", path: "/v1/run/tiktok.song_videos" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0006 },
            label: "request",
        },
    },
});

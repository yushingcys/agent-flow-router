// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Spotify Play Count",
        summary:
            "Fetch stream counts and stats for a Spotify track, album, or artist URL.",
        description:
            "Fetch stream counts and stats for a Spotify track, album, or artist URL.",
        docsUrl: "https://getanyapi.com/api/spotify/play-count",
        categories: ["spotify"],
    },
    endpoint: "/spotify.play_count",
    request: { method: "POST", path: "/v1/run/spotify.play_count" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00228 },
            label: "request",
        },
    },
});

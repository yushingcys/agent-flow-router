// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Spotify Track",
        summary:
            "Fetch a Spotify track's play count, popularity, duration, and album details by track URL or ID.",
        description:
            "Fetch a Spotify track's play count, popularity, duration, and album details by track URL or ID.",
        docsUrl: "https://getanyapi.com/api/spotify/track",
        categories: ["spotify"],
    },
    endpoint: "/spotify.track",
    request: { method: "POST", path: "/v1/run/spotify.track" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});

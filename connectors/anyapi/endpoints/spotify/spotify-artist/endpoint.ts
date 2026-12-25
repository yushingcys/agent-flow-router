// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Spotify Artist",
        summary:
            "Fetch a Spotify artist's discography (albums, singles, top tracks) and metadata by artist URL or ID.",
        description:
            "Fetch a Spotify artist's discography (albums, singles, top tracks) and metadata by artist URL or ID.",
        docsUrl: "https://getanyapi.com/api/spotify/artist",
        categories: ["spotify"],
    },
    endpoint: "/spotify.artist",
    request: { method: "POST", path: "/v1/run/spotify.artist" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});

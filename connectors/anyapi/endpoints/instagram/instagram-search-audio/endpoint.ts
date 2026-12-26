// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Audio Search",
        summary:
            "Search Instagram's audio library by keyword and get licensed tracks and creators' original sounds, each with an audio id you can pass to instagram.audio_reels, its title, artist, and length.",
        description:
            "Search Instagram's audio library by keyword and get licensed tracks and creators' original sounds, each with an audio id you can pass to instagram.audio_reels, its title, artist, and length.",
        docsUrl: "https://getanyapi.com/api/instagram/search-audio",
        categories: ["instagram"],
    },
    endpoint: "/instagram.search_audio",
    request: { method: "POST", path: "/v1/run/instagram.search_audio" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0011 },
            label: "request",
        },
    },
});

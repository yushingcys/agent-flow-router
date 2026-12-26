// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Spotify Podcast Episodes",
        summary:
            "List a Spotify podcast show's episodes with titles, durations, descriptions, and release dates by show URL or ID.",
        description:
            "List a Spotify podcast show's episodes with titles, durations, descriptions, and release dates by show URL or ID.",
        docsUrl: "https://getanyapi.com/api/spotify/podcast-episodes",
        categories: ["spotify"],
    },
    endpoint: "/spotify.podcast_episodes",
    request: { method: "POST", path: "/v1/run/spotify.podcast_episodes" },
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

// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Media Transcript",
        summary:
            "Get the spoken-audio transcript text for an Instagram post or reel by URL, for videos of up to two minutes.",
        description:
            "Get the spoken-audio transcript text for an Instagram post or reel by URL, for videos of up to two minutes. For longer videos, use instagram.reel_transcript.",
        docsUrl: "https://getanyapi.com/api/instagram/media-transcript",
        categories: ["instagram"],
    },
    endpoint: "/instagram.media_transcript",
    request: { method: "POST", path: "/v1/run/instagram.media_transcript" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});

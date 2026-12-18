// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Reels by Audio",
        summary:
            "List Instagram reels that use a given audio track by audio id.",
        description:
            "List Instagram reels that use a given audio track by audio id.",
        docsUrl: "https://getanyapi.com/api/instagram/audio-reels",
        categories: ["instagram"],
    },
    endpoint: "/instagram.audio_reels",
    request: { method: "POST", path: "/v1/run/instagram.audio_reels" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0011 },
            label: "request",
        },
    },
});

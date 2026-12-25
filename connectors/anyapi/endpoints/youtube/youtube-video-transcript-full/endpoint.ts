// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI YouTube Video Transcript (Provenance)",
        summary:
            "Get a YouTube transcript with timestamps: timed caption segments for a video or Short, and whether they are creator-written or auto-generated.",
        description:
            "Get a YouTube transcript with timestamps: timed caption segments for a video or Short, and whether they are creator-written or auto-generated.",
        docsUrl: "https://getanyapi.com/api/youtube/video-transcript-full",
        categories: ["youtube"],
    },
    endpoint: "/youtube.video_transcript_full",
    request: { method: "POST", path: "/v1/run/youtube.video_transcript_full" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00157 },
            label: "request",
        },
    },
});

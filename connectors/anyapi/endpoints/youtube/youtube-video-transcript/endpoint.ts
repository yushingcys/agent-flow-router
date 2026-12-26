// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI YouTube Video Transcript",
        summary:
            "Get a YouTube transcript: the captions or subtitles of a YouTube video or Short, by URL or video ID.",
        description:
            "Get a YouTube transcript: the captions or subtitles of a YouTube video or Short, by URL or video ID.",
        docsUrl: "https://getanyapi.com/api/youtube/video-transcript",
        categories: ["youtube"],
        notes: ["Send at least one of: url, id."],
    },
    endpoint: "/youtube.video_transcript",
    request: { method: "POST", path: "/v1/run/youtube.video_transcript" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00032 },
            label: "request",
        },
    },
});

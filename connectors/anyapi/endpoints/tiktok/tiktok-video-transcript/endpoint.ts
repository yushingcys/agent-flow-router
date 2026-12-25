// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Video Transcript (native captions)",
        summary:
            "Fetch the caption track TikTok itself published for a video, as TikTok wrote it.",
        description:
            "Fetch the caption track TikTok itself published for a video, as TikTok wrote it. It is the cheapest way to get the words, and it is only as good as TikTok's own transcription: it mishears names and uncommon words, and many videos - especially non-English ones - have no caption track at all, which comes back as not found. When you need the words to be right, or there is no track to read, tiktok.video_transcript_full transcribes the audio with AnyAPI's own speech-to-text instead.",
        docsUrl: "https://getanyapi.com/api/tiktok/video-transcript",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.video_transcript",
    request: { method: "POST", path: "/v1/run/tiktok.video_transcript" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00089 },
            label: "request",
        },
    },
});

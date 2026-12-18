// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Video Transcript (AnyAPI speech to text)",
        summary:
            "Transcribe the spoken audio of a TikTok video with AnyAPI's own speech-to-text: timed sentence-level segments, speaker labels, detected language, and optional per-word timings, for videos TikTok pu...",
        description:
            "Transcribe the spoken audio of a TikTok video with AnyAPI's own speech-to-text: timed sentence-level segments, speaker labels, detected language, and optional per-word timings, for videos TikTok publishes no caption track for and for videos whose caption track gets the words wrong. AnyAPI downloads the video and runs the audio through MAI-Transcribe-2 rather than reading anything TikTok wrote, which is why it handles non-English speech and hears words the native captions mishear. The answer also carries the video's id, URL, creator handle, and cover image. Turn on hostVideo to also get the MP4 on a hosted link that plays without TikTok's signed, short-lived CDN URL expiring on you. If you only want whatever TikTok itself published and you want it for a tenth of the price, tiktok.video_transcript is that.",
        docsUrl: "https://getanyapi.com/api/tiktok/video-transcript-full",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.video_transcript_full",
    request: { method: "POST", path: "/v1/run/tiktok.video_transcript_full" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                call: {
                    kind: UsageModelKind.PER_CALL,
                    consumes: { credit: "default", amount: 0.0015 },
                    label: "base fee",
                },
                minutes: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.MINUTE,
                    consumes: { credit: "default", amount: 0.006 },
                    label: "audio minutes",
                },
                hosting: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    consumes: { credit: "default", amount: 0.0045 },
                    label: "hosted MP4 link",
                },
            },
        },
        estimate: ({ data }) => ({
            counts: {
                minutes: 16,
                ...(data.input.body.hostVideo ? { hosting: 1 } : {}),
            },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                minutes: Math.min(
                    Math.ceil(
                        (utils.json.optionalNum(
                            data.output,
                            "$.output.data.durationSeconds",
                        ) ?? 0) / 60,
                    ),
                    16,
                ),
                ...(data.input.body.hostVideo ? { hosting: 1 } : {}),
            },
        }),
    },
});

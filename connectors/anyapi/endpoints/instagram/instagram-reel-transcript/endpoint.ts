// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Reel Transcript",
        summary:
            "Transcribe any public Instagram reel or video post: the full speech transcript, speaker labels, and word-level timestamps, from a reel, /p/, or /tv/ URL or an Instagram CDN media URL you already hold.",
        description:
            "Transcribe any public Instagram reel or video post: the full speech transcript, speaker labels, and word-level timestamps, from a reel, /p/, or /tv/ URL or an Instagram CDN media URL you already hold. A video post is transcribed exactly like a reel. A photo post comes back found with its record and an empty transcript, charged the request price only. Transcription runs on MAI-Transcribe-2, chosen for its accuracy and its speaker labels. Turn on hostVideo to also get the MP4 on a hosted link that plays without an Instagram session. If you only want the text, instagram.media_transcript is the cheaper transcript-only option; if you only want the file, instagram.post is where you go.",
        docsUrl: "https://getanyapi.com/api/instagram/reel-transcript",
        categories: ["instagram"],
    },
    endpoint: "/instagram.reel_transcript",
    request: { method: "POST", path: "/v1/run/instagram.reel_transcript" },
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
                            "$.output.data.items[0].durationSeconds",
                        ) ?? 0) / 60,
                    ),
                    16,
                ),
                ...(data.input.body.hostVideo ? { hosting: 1 } : {}),
            },
        }),
    },
});

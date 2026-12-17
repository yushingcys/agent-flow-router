import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Supadata YouTube: Translate Video Transcript",
        summary: "Translate a YouTube video transcript into a target language.",
        description:
            "Translate a YouTube video transcript into another language. " +
            "Pass `url` or `videoId` and the target ISO 639-1 `lang`. " +
            "Requires a Supadata Pro plan or higher.",
        docsUrl:
            "https://docs.supadata.ai/api-reference/endpoint/youtube/translation",
        categories: ["youtube"],
        notes: [
            "Requires a Supadata Pro plan or higher.",
            "Billed at 30 credits per minute of video, settled from `x-billable-requests`.",
        ],
    },
    request: { method: "GET", path: "/v1/youtube/transcript/translate" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 30 },
        },
    },
});

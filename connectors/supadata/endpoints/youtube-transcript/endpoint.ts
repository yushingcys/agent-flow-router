import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Supadata YouTube: Get Video Transcript",
        summary:
            "Get native captions or transcript for a YouTube video by URL or videoId in timestamped chunks or plain text.",
        description:
            "Get transcript from a YouTube video in various formats and " +
            "languages. Pass either `url` or `videoId`. If `lang` is omitted " +
            "or unavailable, returns the first available language.",
        docsUrl:
            "https://docs.supadata.ai/api-reference/endpoint/youtube/transcript",
        categories: ["youtube"],
    },
    request: { method: "GET", path: "/v1/youtube/transcript" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});

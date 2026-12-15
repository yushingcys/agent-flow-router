import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Supadata YouTube: Get Video Metadata",
        summary: "Get detailed metadata for a YouTube video by URL or ID.",
        description:
            "Fetch metadata for a YouTube video including title, description, " +
            "duration, channel details, view/like counts, tags, and available " +
            "transcript languages.",
        docsUrl:
            "https://docs.supadata.ai/api-reference/endpoint/youtube/video-get",
        categories: ["youtube"],
    },
    request: { method: "GET", path: "/v1/youtube/video" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});

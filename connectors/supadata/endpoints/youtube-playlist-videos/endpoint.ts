import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Supadata YouTube: Get Playlist Video IDs",
        summary: "List video IDs contained in a YouTube playlist.",
        description: "Get video IDs from a YouTube playlist by URL or ID.",
        docsUrl:
            "https://docs.supadata.ai/api-reference/endpoint/youtube/playlist-videos",
        categories: ["youtube"],
    },
    request: { method: "GET", path: "/v1/youtube/playlist/videos" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});

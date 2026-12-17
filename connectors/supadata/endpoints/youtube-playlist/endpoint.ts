import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Supadata YouTube: Get Playlist Metadata",
        summary:
            "Get metadata for a YouTube playlist including title, description, video count, and channel.",
        description: "Get metadata for a YouTube playlist by URL or ID.",
        docsUrl:
            "https://docs.supadata.ai/api-reference/endpoint/youtube/playlist",
        categories: ["youtube"],
    },
    request: { method: "GET", path: "/v1/youtube/playlist" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});

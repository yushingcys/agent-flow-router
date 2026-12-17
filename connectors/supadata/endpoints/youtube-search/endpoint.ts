import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Supadata YouTube: Search",
        summary:
            "Search YouTube for videos, channels, playlists, and movies with upload date, duration, sort, and feature filters.",
        description:
            "Search YouTube with filters for content type, upload date, " +
            "duration, sort order, and video features (e.g. subtitles, 4k, hd). " +
            "Supports pagination via `nextPageToken` or automatic pagination via `limit`.",
        docsUrl:
            "https://docs.supadata.ai/api-reference/endpoint/youtube/search",
        categories: ["youtube", "video-search"],
    },
    request: { method: "GET", path: "/v1/youtube/search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});

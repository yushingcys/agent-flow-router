import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Supadata YouTube: Get Channel Video IDs",
        summary:
            "List video, Shorts, and live stream IDs published by a YouTube channel.",
        description:
            "Get video IDs from a YouTube channel by URL, handle, or ID, " +
            "optionally filtered by type (`all`, `video`, `short`, `live`).",
        docsUrl:
            "https://docs.supadata.ai/api-reference/endpoint/youtube/channel-videos",
        categories: ["youtube"],
    },
    request: { method: "GET", path: "/v1/youtube/channel/videos" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});

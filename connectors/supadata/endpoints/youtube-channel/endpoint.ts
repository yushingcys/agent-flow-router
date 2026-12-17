import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Supadata YouTube: Get Channel Metadata",
        summary:
            "Fetch YouTube channel metadata including name, handle, description, subscriber count, and video count.",
        description:
            "Get metadata for a YouTube channel by channel URL, @handle, or " +
            "UC channel ID.",
        docsUrl:
            "https://docs.supadata.ai/api-reference/endpoint/youtube/channel",
        categories: ["youtube"],
    },
    request: { method: "GET", path: "/v1/youtube/channel" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});

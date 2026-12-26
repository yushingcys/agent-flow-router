// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI YouTube Community Post",
        summary:
            "Fetch a single YouTube community post by URL (text, images, channel, publish time).",
        description:
            "Fetch a single YouTube community post by URL (text, images, channel, publish time).",
        docsUrl: "https://getanyapi.com/api/youtube/community-post",
        categories: ["youtube"],
    },
    endpoint: "/youtube.community_post",
    request: { method: "POST", path: "/v1/run/youtube.community_post" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00115 },
            label: "request",
        },
    },
});

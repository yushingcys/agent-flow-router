// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Bluesky Post",
        summary:
            "Get a single Bluesky post by URL - text, author handle, like, reply, and repost counts as clean JSON.",
        description:
            "Get a single Bluesky post by URL - text, author handle, like, reply, and repost counts as clean JSON.",
        docsUrl: "https://getanyapi.com/api/bluesky/post",
        categories: ["bluesky"],
    },
    endpoint: "/bluesky.post",
    request: { method: "POST", path: "/v1/run/bluesky.post" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0011 },
            label: "request",
        },
    },
});

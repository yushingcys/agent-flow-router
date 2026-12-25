// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Hacker News Profile",
        summary:
            "Get a Hacker News user's public profile by username - karma, bio, and account details as clean JSON.",
        description:
            "Get a Hacker News user's public profile by username - karma, bio, and account details as clean JSON.",
        docsUrl: "https://getanyapi.com/api/hackernews/profile",
        categories: ["hackernews"],
    },
    endpoint: "/hackernews.profile",
    request: { method: "POST", path: "/v1/run/hackernews.profile" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0015 },
            label: "request",
        },
    },
});

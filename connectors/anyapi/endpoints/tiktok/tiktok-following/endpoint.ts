// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Following",
        summary:
            "List the accounts a TikTok user follows (handle, display name, follower count, bio) by username.",
        description:
            "List the accounts a TikTok user follows (handle, display name, follower count, bio) by username.",
        docsUrl: "https://getanyapi.com/api/tiktok/following",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.following",
    request: { method: "POST", path: "/v1/run/tiktok.following" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0008 },
            label: "request",
        },
    },
});

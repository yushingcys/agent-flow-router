// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Threads Profile",
        summary:
            "Fetch a Threads user's public profile (bio, follower count, verification, profile picture) by username.",
        description:
            "Fetch a Threads user's public profile (bio, follower count, verification, profile picture) by username.",
        docsUrl: "https://getanyapi.com/api/threads/profile",
        categories: ["threads"],
    },
    endpoint: "/threads.profile",
    request: { method: "POST", path: "/v1/run/threads.profile" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0011 },
            label: "request",
        },
    },
});

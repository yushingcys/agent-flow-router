// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Snapchat Profile",
        summary:
            "Fetch a Snapchat user's public profile by username: display name, bio, subscriber count, and recent public content.",
        description:
            "Fetch a Snapchat user's public profile by username: display name, bio, subscriber count, and recent public content.",
        docsUrl: "https://getanyapi.com/api/snapchat/profile",
        categories: ["snapchat"],
    },
    endpoint: "/snapchat.profile",
    request: { method: "POST", path: "/v1/run/snapchat.profile" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0011 },
            label: "request",
        },
    },
});

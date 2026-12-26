// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Bluesky Profile",
        summary:
            "Get a Bluesky user's public profile by handle - display name, bio, follower and post counts as clean JSON.",
        description:
            "Get a Bluesky user's public profile by handle - display name, bio, follower and post counts as clean JSON.",
        docsUrl: "https://getanyapi.com/api/bluesky/profile",
        categories: ["bluesky"],
    },
    endpoint: "/bluesky.profile",
    request: { method: "POST", path: "/v1/run/bluesky.profile" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00045 },
            label: "request",
        },
    },
});

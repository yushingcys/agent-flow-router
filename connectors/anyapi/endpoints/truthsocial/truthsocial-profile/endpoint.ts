// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Truth Social Profile",
        summary:
            "Get a Truth Social account's public profile by handle - display name, bio, follower/following counts, and post count as clean JSON.",
        description:
            "Get a Truth Social account's public profile by handle - display name, bio, follower/following counts, and post count as clean JSON.",
        docsUrl: "https://getanyapi.com/api/truthsocial/profile",
        categories: ["truthsocial"],
    },
    endpoint: "/truthsocial.profile",
    request: { method: "POST", path: "/v1/run/truthsocial.profile" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0011 },
            label: "request",
        },
    },
});

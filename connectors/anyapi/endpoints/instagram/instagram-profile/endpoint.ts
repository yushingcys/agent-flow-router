// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Profile",
        summary:
            "Fetch an Instagram account's public profile (followers, posts, bio, verification) by handle.",
        description:
            "Fetch an Instagram account's public profile (followers, posts, bio, verification) by handle.",
        docsUrl: "https://getanyapi.com/api/instagram/profile",
        categories: ["instagram"],
    },
    endpoint: "/instagram.profile",
    request: { method: "POST", path: "/v1/run/instagram.profile" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
            label: "request",
        },
    },
});

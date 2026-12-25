// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI GitHub User",
        summary:
            "Fetch a GitHub user's public profile by handle (name, bio, company, location, followers, and repo counts).",
        description:
            "Fetch a GitHub user's public profile by handle (name, bio, company, location, followers, and repo counts).",
        docsUrl: "https://getanyapi.com/api/github/user",
        categories: ["github"],
    },
    endpoint: "/github.user",
    request: { method: "POST", path: "/v1/run/github.user" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00045 },
            label: "request",
        },
    },
});

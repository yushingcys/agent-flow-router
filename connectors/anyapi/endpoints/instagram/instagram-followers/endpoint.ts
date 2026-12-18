// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Followers",
        summary:
            "List about the first 50 followers of any public Instagram account by username: follower usernames, names, and profile details.",
        description:
            "List about the first 50 followers of any public Instagram account by username: follower usernames, names, and profile details. Instagram caps follower lists, so this returns one page, not the whole list.",
        docsUrl: "https://getanyapi.com/api/instagram/followers",
        categories: ["instagram"],
    },
    endpoint: "/instagram.followers",
    request: { method: "POST", path: "/v1/run/instagram.followers" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00188 },
            label: "request",
        },
    },
});

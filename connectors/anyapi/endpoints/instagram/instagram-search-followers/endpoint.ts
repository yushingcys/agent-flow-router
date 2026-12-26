// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Search Followers",
        summary:
            "Search the followers of a public Instagram account by name or username, using Instagram's own follower search.",
        description:
            "Search the followers of a public Instagram account by name or username, using Instagram's own follower search. On smaller accounts it searches the whole follower list and returns close matches ranked by Instagram. On large accounts Instagram does not support searching followers, so the result is the account's most recent followers instead, whatever the query. Returns usernames, names, and profile details.",
        docsUrl: "https://getanyapi.com/api/instagram/search-followers",
        categories: ["instagram"],
    },
    endpoint: "/instagram.search_followers",
    request: { method: "POST", path: "/v1/run/instagram.search_followers" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00215 },
            label: "request",
        },
    },
});

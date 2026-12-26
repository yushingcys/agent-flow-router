// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Search Following",
        summary:
            "Search the accounts a public Instagram user follows by name or username.",
        description:
            "Search the accounts a public Instagram user follows by name or username. Matching is Instagram's own loose search, so results are close matches ranked by Instagram and some may not contain your exact word. Returns usernames, names, and profile details.",
        docsUrl: "https://getanyapi.com/api/instagram/search-following",
        categories: ["instagram"],
    },
    endpoint: "/instagram.search_following",
    request: { method: "POST", path: "/v1/run/instagram.search_following" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0021 },
            label: "request",
        },
    },
});

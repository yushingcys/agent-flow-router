// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI X / Twitter User Search",
        summary:
            "Search X (Twitter) accounts by keyword - the People tab of X search.",
        description:
            "Search X (Twitter) accounts by keyword - the People tab of X search. Matches handles, display names, and profile bios, and returns normalized profile records with follower, following, and post counts plus cursor pagination. Use twitter.search for posts.",
        docsUrl: "https://getanyapi.com/api/x-twitter/search-users",
        categories: ["twitter"],
    },
    endpoint: "/twitter.search_users",
    request: { method: "POST", path: "/v1/run/twitter.search_users" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00054 },
            label: "request",
        },
    },
});

// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Reddit Search",
        summary: "Search Reddit posts across all subreddits by query.",
        description: "Search Reddit posts across all subreddits by query.",
        docsUrl: "https://getanyapi.com/api/reddit/search",
        categories: ["reddit"],
    },
    endpoint: "/reddit.search",
    request: { method: "POST", path: "/v1/run/reddit.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00035 },
            label: "request",
        },
    },
});

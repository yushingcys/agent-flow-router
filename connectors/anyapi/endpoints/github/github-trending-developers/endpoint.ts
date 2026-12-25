// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI GitHub Trending Developers",
        summary:
            "List trending GitHub developers (rank, username, name, avatar, and their most popular repository), optionally filtered by programming language and time range.",
        description:
            "List trending GitHub developers (rank, username, name, avatar, and their most popular repository), optionally filtered by programming language and time range.",
        docsUrl: "https://getanyapi.com/api/github/trending-developers",
        categories: ["github"],
    },
    endpoint: "/github.trending_developers",
    request: { method: "POST", path: "/v1/run/github.trending_developers" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});

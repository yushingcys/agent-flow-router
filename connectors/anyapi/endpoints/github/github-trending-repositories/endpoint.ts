// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI GitHub Trending Repositories",
        summary:
            "List GitHub Trending repositories (rank, stars, stars gained today, language, and description), filterable by language and time window.",
        description:
            "List GitHub Trending repositories (rank, stars, stars gained today, language, and description), filterable by language and time window.",
        docsUrl: "https://getanyapi.com/api/github/trending-repositories",
        categories: ["github"],
    },
    endpoint: "/github.trending_repositories",
    request: { method: "POST", path: "/v1/run/github.trending_repositories" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});

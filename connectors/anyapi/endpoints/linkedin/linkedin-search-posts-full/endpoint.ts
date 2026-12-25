// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Post Search (full)",
        summary:
            "Search public LinkedIn posts with rich author, engagement, attachment, and poll details.",
        description:
            "Search public LinkedIn posts with rich author, engagement, attachment, and poll details. Use this when you need to filter by author, company, industry, mention or content type, sort the results, or need full author and attachment details; it is priced per post returned. For a plain keyword search at a flat price per page, use linkedin.search_posts.",
        docsUrl: "https://getanyapi.com/api/linkedin/search-posts-full",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.search_posts_full",
    request: { method: "POST", path: "/v1/run/linkedin.search_posts_full" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.005 },
            label: "request",
        },
    },
});

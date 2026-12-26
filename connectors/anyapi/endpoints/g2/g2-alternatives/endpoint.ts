// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI G2 Alternatives",
        summary:
            "List the alternatives G2 ranks for a software product, by slug or URL: each one's rating, review count, seller, what reviewers say in comparison, and the categories they share.",
        description:
            "List the alternatives G2 ranks for a software product, by slug or URL: each one's rating, review count, seller, what reviewers say in comparison, and the categories they share.",
        docsUrl: "https://getanyapi.com/api/g2/alternatives",
        categories: ["software-reviews"],
    },
    endpoint: "/g2.alternatives",
    request: { method: "POST", path: "/v1/run/g2.alternatives" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});

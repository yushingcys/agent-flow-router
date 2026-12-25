// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Company Posts (basic)",
        summary: "Post text and link only.",
        description:
            "Post text and link only. No engagement counts, author details, media, or reaction breakdown - for those use linkedin.company_posts.",
        docsUrl: "https://getanyapi.com/api/linkedin/company-posts-thin",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.company_posts_thin",
    request: { method: "POST", path: "/v1/run/linkedin.company_posts_thin" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00045 },
            label: "request",
        },
    },
});

// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Glassdoor Company",
        summary:
            "Fetch a Glassdoor company profile by employer id or company URL: overall and category ratings, review, salary and interview counts, CEO approval, size, revenue, industry and headquarters.",
        description:
            "Fetch a Glassdoor company profile by employer id or company URL: overall and category ratings, review, salary and interview counts, CEO approval, size, revenue, industry and headquarters.",
        docsUrl: "https://getanyapi.com/api/glassdoor/company",
        categories: ["company-reviews"],
    },
    endpoint: "/glassdoor.company",
    request: { method: "POST", path: "/v1/run/glassdoor.company" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});

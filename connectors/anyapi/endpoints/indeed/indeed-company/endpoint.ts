// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Indeed Company",
        summary:
            "Fetch an Indeed company page by name or URL: rating and review count, CEO approval, size, revenue band, industry, headquarters, founding year and description.",
        description:
            "Fetch an Indeed company page by name or URL: rating and review count, CEO approval, size, revenue band, industry, headquarters, founding year and description.",
        docsUrl: "https://getanyapi.com/api/indeed/company",
        categories: ["company-reviews"],
    },
    endpoint: "/indeed.company",
    request: { method: "POST", path: "/v1/run/indeed.company" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});

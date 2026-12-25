// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Company",
        summary:
            "Look up a company on LinkedIn by company page URL: industry, employee count, headquarters, founded year, website, and description.",
        description:
            "Look up a company on LinkedIn by company page URL: industry, employee count, headquarters, founded year, website, and description.",
        docsUrl: "https://getanyapi.com/api/linkedin/company",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.company",
    request: { method: "POST", path: "/v1/run/linkedin.company" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    timeouts: { requestMs: 300_000, runMs: 300_000 },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00027 },
            label: "request",
        },
    },
});

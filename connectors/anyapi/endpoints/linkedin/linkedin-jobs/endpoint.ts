// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Jobs",
        summary:
            "Search LinkedIn job listings by title and location - full records with description, salary, applicant count, seniority, company details, and benefits.",
        description:
            "Search LinkedIn job listings by title and location - full records with description, salary, applicant count, seniority, company details, and benefits. Up to 25 jobs per request.",
        docsUrl: "https://getanyapi.com/api/linkedin/jobs",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.jobs",
    request: { method: "POST", path: "/v1/run/linkedin.jobs" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0195 },
            label: "request",
        },
    },
});

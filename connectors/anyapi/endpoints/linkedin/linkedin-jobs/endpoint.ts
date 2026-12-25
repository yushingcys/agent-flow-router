// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Jobs",
        summary:
            "Search LinkedIn jobs by title and location: full job listings with description, salary, seniority, applicant count, and company, up to 25 per call.",
        description:
            "Search LinkedIn jobs by title and location: full job listings with description, salary, seniority, applicant count, and company, up to 25 per call.",
        docsUrl: "https://getanyapi.com/api/linkedin/jobs",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.jobs",
    request: { method: "POST", path: "/v1/run/linkedin.jobs" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.0195 },
            label: "pages",
        },
        estimate: ({ data }) => ({
            counts: { PAGE: data.input.body.pages ?? 1 },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                PAGE: utils.json.optionalNum(data.output, "$.costUsd") === 0
                    ? 0
                    : (data.input.body.pages ?? 1),
            },
        }),
    },
});

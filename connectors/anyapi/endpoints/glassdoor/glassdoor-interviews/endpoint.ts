// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Glassdoor Interviews",
        summary:
            "Fetch a page of Glassdoor interview reports for a company by employer id or company URL: role, difficulty, experience, outcome, how the candidate applied, the process and the questions asked.",
        description:
            "Fetch a page of Glassdoor interview reports for a company by employer id or company URL: role, difficulty, experience, outcome, how the candidate applied, the process and the questions asked. Page with cursor.",
        docsUrl: "https://getanyapi.com/api/glassdoor/interviews",
        categories: ["company-reviews"],
    },
    endpoint: "/glassdoor.interviews",
    request: { method: "POST", path: "/v1/run/glassdoor.interviews" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00085 },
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

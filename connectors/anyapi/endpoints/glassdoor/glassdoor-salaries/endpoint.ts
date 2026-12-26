// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Glassdoor Salaries",
        summary:
            "Fetch a page of Glassdoor salary figures for a company by employer id or company URL: per job title, the number of reports and the mean, median and 10th to 90th percentile base pay, total pay and c...",
        description:
            "Fetch a page of Glassdoor salary figures for a company by employer id or company URL: per job title, the number of reports and the mean, median and 10th to 90th percentile base pay, total pay and cash bonus. Page with cursor.",
        docsUrl: "https://getanyapi.com/api/glassdoor/salaries",
        categories: ["company-reviews"],
    },
    endpoint: "/glassdoor.salaries",
    request: { method: "POST", path: "/v1/run/glassdoor.salaries" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00197 },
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

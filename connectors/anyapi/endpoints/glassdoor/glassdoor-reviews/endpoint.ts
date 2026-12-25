// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Glassdoor Reviews",
        summary:
            "Fetch a page of Glassdoor employee reviews for a company by employer id or company URL: headline, pros, cons, overall and category ratings, the reviewer's role and date.",
        description:
            "Fetch a page of Glassdoor employee reviews for a company by employer id or company URL: headline, pros, cons, overall and category ratings, the reviewer's role and date. Page with cursor.",
        docsUrl: "https://getanyapi.com/api/glassdoor/reviews",
        categories: ["company-reviews"],
    },
    endpoint: "/glassdoor.reviews",
    request: { method: "POST", path: "/v1/run/glassdoor.reviews" },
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

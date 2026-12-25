// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Job Search - TheirStack",
        summary:
            "Search TheirStack's job-post index by company, technology, keyword, title, seniority, salary, location and how recently the post appeared, and get the hiring company's full firmographic record with...",
        description:
            "Search TheirStack's job-post index by company, technology, keyword, title, seniority, salary, location and how recently the post appeared, and get the hiring company's full firmographic record with every post. Billed per job returned.",
        docsUrl: "https://getanyapi.com/api/job-search/theirstack",
        categories: ["jobs"],
        notes: ["Send at least one filter."],
    },
    endpoint: "/job_search.theirstack",
    request: { method: "POST", path: "/v1/run/job_search.theirstack" },
    input: {
        schema: {
            body: zBody.extend({
                limit: zBody.shape.limit.unwrap().default(25),
            }),
            queryParams: zQuery,
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            consumes: { credit: "default", amount: 0.0672 },
            label: "results",
        },
        estimate: ({ data }) => ({
            counts: { RESULT: Math.min(data.input.body.limit, 148) },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    148,
                ),
            },
        }),
    },
});

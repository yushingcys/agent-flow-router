import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zSearchBody } from "./schema/inputs.ts";
import { z } from "zod";

/** POST /v1/nlp-search/run - people or companies from plain language. */
export default defineEndpoint({
    meta: {
        displayName: "Search People or Companies",
        summary: "Search people or companies by describing them in plain " +
            "language.",
        description: "Describe who or what you are looking for, e.g. Senior " +
            "Product Managers at Series A FinTech startups in New York. " +
            "Fiber reads the request into structured filters and returns " +
            "matching companies when the request is about companies, " +
            "otherwise people. output.results.resultType says which, " +
            "output.parsedParams shows the filters used, and " +
            "output.unsupportedFilters lists parts of the request it " +
            "could not express.",
        docsUrl: "https://api.fiber.ai/ai-docs/slushieRun.md",
        categories: ["people-enrichment", "company-enrichment"],
        notes: [
            "2 credits to read the request, on the first page only, plus " +
            "1 credit per result returned.",
            "To page, send output.nextPageToken as pageToken; query is " +
            "ignored then.",
            "When nothing matches, filters may be relaxed automatically; " +
            "output.autoLoosenings says which.",
        ],
    },
    request: { method: "POST", path: "/nlp-search/run" },
    input: {
        schema: {
            body: z.union([
                zSearchBody.required({ query: true, pageSize: true }),
                zSearchBody.required({ pageToken: true, pageSize: true }),
            ]).describe(
                "Provide query for a new search, or pageToken for the next page.",
            ),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                interpretation: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "request interpretation",
                    description: "first page only",
                    consumes: { credit: "default", amount: 2 },
                },
                result: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "people or companies",
                    consumes: { credit: "default", amount: 1 },
                },
            },
        },
        estimate: ({ data }) => ({
            counts: {
                interpretation: data.input.body.pageToken === undefined ? 1 : 0,
                result: data.input.body.pageSize,
            },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                interpretation: data.input.body.pageToken === undefined ? 1 : 0,
                result: utils.json.optionalLen(
                    data.output,
                    "$.output.results.people",
                ) ??
                    utils.json.optionalLen(
                        data.output,
                        "$.output.results.companies",
                    ) ?? 0,
            },
        }),
    },
});

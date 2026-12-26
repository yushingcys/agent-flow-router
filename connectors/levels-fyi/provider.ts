import { defineProvider, presets, UsageModelKind } from "@shared/core";

/**
 * Levels.fyi (levels.fyi) - compensation benchmarks and salary records from
 * the official Compensation API (`https://api.levels.fyi/v1/api`, OpenAPI at
 * api.levels.fyi/reference/openapi.json, read 2026-12-25), auth the
 * `x-api-key` header. Synchronous JSON endpoints.
 *
 * Companies, locations and job families are canonical slugs, never free
 * text: the three `lookup` searches resolve them.
 *
 * BILLING: a licensed subscription with per-key product entitlements. No
 * response reports a cost, so every successful request counts as one call
 * against the `default` pool; the broker card prices it.
 */
export default defineProvider({
    name: "levels-fyi",
    meta: {
        displayName: "Levels.fyi",
        summary:
            "Compensation data by role, level, company and location, from salary percentiles to single records.",
        description: "Levels.fyi - verified compensation data: salary " +
            "percentiles per level for a job family, base, stock and bonus " +
            "by a company's own levels, the top-paying companies, single " +
            "anonymized salary records, company profiles, and a written " +
            "brief on how a company pays, including benefits.",
        homepageUrl: "https://www.levels.fyi",
        docsUrl: "https://api.levels.fyi/reference",
        categories: ["jobs"],
        notes: [
            "Companies, locations and job families are slugs (e.g. " +
            "software-engineer, san-francisco-bay-area): resolve names with " +
            "/lookup/companies, /lookup/locations and /lookup/job-families.",
            "What a key can read depends on its Levels.fyi products; " +
            "anything else answers 403.",
        ],
    },
    auth: { inject: presets.auth.header("x-api-key") },
    request: { baseUrl: "https://api.levels.fyi/v1/api" },
    timeouts: { requestMs: 30_000, runMs: 35_000 },
    usage: {
        credits: { default: { label: "Levels.fyi API requests" } },
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "request",
            consumes: { credit: "default", amount: 1 },
        },
    },
    output: {
        /** The reference documents error statuses but no body shape. */
        fromError: ({ data, utils }) => {
            const message = utils.json.optionalGet(data.output, "$.message");
            return {
                message: typeof message === "string" && message !== ""
                    ? message
                    : "Levels.fyi API error",
                raw: data.output,
            };
        },
    },
});

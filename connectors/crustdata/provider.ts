import { defineProvider } from "@shared/core";

/**
 * Crustdata API (`https://api.crustdata.com`) — B2B company & people
 * intelligence for competitive research, fundraising tracking, and pitch
 * decks: company enrichment (funding, headcount growth, web traffic, job
 * openings, news signals), company database screening, person enrichment,
 * and people database search.
 *
 * Authentication: `Authorization: Token <CRUSTDATA_API_KEY>`.
 *
 * Billing: single prepaid credit pool `default` (~$0.05/credit):
 *   - Company / person enrichment: 1 credit per returned record from DB,
 *     5 credits per record with `enrich_realtime: true`.
 *   - Database search (`companydb/search`, `persondb/search`): 0.03 credits
 *     per returned result row ($0.0015/result).
 */
export default defineProvider({
    name: "crustdata",
    meta: {
        displayName: "Crustdata",
        summary:
            "B2B company and people intelligence: funding, headcount growth, web traffic, signals, and executive profiles.",
        description:
            "Query Crustdata's B2B company and people datasets for competitive " +
            "intelligence and pitch-deck research: enrich companies by domain " +
            "or LinkedIn URL with funding history, employee headcount growth, " +
            "department trends, web traffic, and job signals; screen millions " +
            "of companies with structured filters; enrich founder and " +
            "executive profiles; and search professionals by role and company.",
        homepageUrl: "https://crustdata.com",
        docsUrl: "https://docs.crustdata.com",
        categories: [
            "company-enrichment",
            "funding-data",
            "people-enrichment",
            "company-news",
        ],
        notes: [
            "Authenticates with `Authorization: Token <apiKey>`.",
            "Enrichment endpoints cost 1 credit per record from cache or 5 credits per record with `enrich_realtime: true`.",
            "In-DB search endpoints (`companydb/search`, `persondb/search`) cost 0.03 credits per returned result.",
            "Failed requests and 4xx/5xx responses settle at $0.",
        ],
    },
    auth: {
        inject: ({ data }) => ({
            ...data.request,
            headers: {
                ...data.request.headers,
                Authorization: "Token " + data.params.apiKey,
            },
        }),
    },
    request: {
        baseUrl: "https://api.crustdata.com",
        headers: { Accept: "application/json" },
    },
    timeouts: { requestMs: 60_000, runMs: 90_000 },
    usage: {
        credits: {
            default: {
                label: "Crustdata credits",
                description: "Crustdata API credits (~$0.05/credit).",
            },
        },
    },
    output: {
        fromError: ({ data, utils }) => {
            const error = utils.json.optionalGet(data.output, "$.error");
            const detail = utils.json.optionalGet(data.output, "$.detail");
            const message = utils.json.optionalGet(data.output, "$.message");
            const picked = [error, detail, message].find((v) =>
                typeof v === "string" && v !== ""
            );
            return {
                message: typeof picked === "string"
                    ? picked
                    : "Crustdata API error",
                raw: data.output,
            };
        },
    },
});

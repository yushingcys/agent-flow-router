import { z } from "zod";
import { defineProvider } from "@shared/core";

/**
 * Crustdata v2 API (`https://api.crustdata.com`, `x-api-version: 2025-11-01`) —
 * B2B company & people intelligence for competitive research, fundraising
 * tracking, and pitch decks: company enrichment (funding, headcount growth,
 * web traffic, job openings, news signals), company search, person enrichment,
 * and people search.
 *
 * Authentication: `Authorization: Bearer <CRUSTDATA_API_KEY>` +
 * `x-api-version: 2025-11-01`.
 *
 * Billing: single prepaid credit pool `default` (~$0.05/credit). Responses
 * carry the authoritative `x-credits-used` header; when present, settlement
 * uses that exact figure, falling back to documented base credit rates when
 * absent.
 */
export default defineProvider({
    name: "crustdata",
    meta: {
        displayName: "Crustdata",
        summary:
            "B2B company and people intelligence: funding, headcount growth, web traffic, signals, and executive profiles.",
        description: "Query Crustdata's versioned B2B company and people API " +
            "(`x-api-version: 2025-11-01`) for competitive intelligence and " +
            "pitch-deck research: enrich companies by domain, name, or " +
            "LinkedIn URL with funding history, employee headcount growth, " +
            "department trends, web traffic, and job signals; search " +
            "millions of companies semantically or with structured filters; " +
            "enrich founder and executive profiles; and search professionals " +
            "by natural-language query, role, or company.",
        homepageUrl: "https://crustdata.com",
        docsUrl: "https://docs.crustdata.com",
        categories: [
            "company-enrichment",
            "funding-data",
            "people-enrichment",
            "company-news",
        ],
        notes: [
            "Authenticates with `Authorization: Bearer <apiKey>` and `x-api-version: 2025-11-01`.",
            "Company enrichment costs 2 base credits per matched company; person enrichment costs 1 base credit per matched profile; search costs 0.03 base credits per result (plus any premium fields/filters requested).",
            "Actual settlement reads Crustdata's `x-credits-used` response header when present. Failed requests and 4xx/5xx responses settle at $0.",
        ],
    },
    auth: {
        inject: ({ data }) => ({
            ...data.request,
            headers: {
                ...data.request.headers,
                Authorization: "Bearer " + data.params.apiKey,
            },
        }),
    },
    request: {
        baseUrl: "https://api.crustdata.com",
        headers: {
            Accept: "application/json",
            "x-api-version": "2025-11-01",
        },
    },
    timeouts: { requestMs: 60_000, runMs: 90_000 },
    lifecycle: {
        state: z.strictObject({
            actualCredits: z.number().nonnegative().optional(),
        }),
        start: async ({ utils }) => {
            const response = await utils.request();
            const raw = response.headers["x-credits-used"];
            const parsed = raw !== undefined &&
                    /^\d+(?:\.\d+)?$/.test(raw.trim())
                ? Number(raw.trim())
                : undefined;
            const actualCredits =
                parsed !== undefined && Number.isFinite(parsed) && parsed >= 0
                    ? parsed
                    : undefined;
            return {
                kind: "COMPLETED",
                httpStatus: response.status,
                output: response.body,
                ...(actualCredits !== undefined
                    ? { state: { data: { actualCredits } } }
                    : {}),
            };
        },
    },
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
            const nested = utils.json.optionalGet(
                data.output,
                "$.error.message",
            );
            const errorMsg = utils.json.optionalGet(data.output, "$.error_msg");
            const error = utils.json.optionalGet(data.output, "$.error");
            const detail = utils.json.optionalGet(data.output, "$.detail");
            const message = utils.json.optionalGet(data.output, "$.message");
            const picked = [nested, errorMsg, error, detail, message].find(
                (v) => typeof v === "string" && v !== "",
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

import { defineProvider, presets } from "@shared/core";

/**
 * Nymeria API v4 (nymeria.io / nymeria.io/docs) — person enrichment,
 * cross-platform social profile discovery, people search, and email
 * verification against `https://www.nymeria.io/api`, authenticated via the
 * `X-API-Key` header (`NYMERIA_API_KEY`).
 *
 * Billing: single credit pool `default` (Starter plan: $39 / 100 credits =
 * $0.39/credit). Nymeria reports per-call spend only in response headers
 * (`X-Call-Credits-Spent`, `X-Total-Limit-Remaining`), which hook fns do not
 * read, so the derived usage fold settles every run:
 *   - `v4/person/enrich` & `v4/email/verify`: 1 credit per 200 response;
 *     404 (no match) and other non-2xx responses settle at $0.
 *   - `v4/person/search`: 1 credit per returned person in `data[]`; an empty
 *     200 result set settles at 0 credits.
 */
export default defineProvider({
    name: "nymeria",
    meta: {
        displayName: "Nymeria",
        summary:
            "Person enrichment, cross-platform social identity resolution, people search, and real-time email verification.",
        description:
            "Resolve LinkedIn profiles, emails, or numeric LinkedIn IDs into " +
            "verified work/personal emails, mobile phones, and cross-platform " +
            "social profiles (`profiles[]`), search professionals by title, " +
            "company, and geography, and verify email deliverability via " +
            "Nymeria API v4.",
        homepageUrl: "https://www.nymeria.io",
        docsUrl: "https://www.nymeria.io/docs",
        categories: ["people-enrichment", "data-validation"],
        notes: [
            "Person enrich and email verify consume 1 Nymeria credit on a 200 match/check; 404 (not found / missing required fields) and errors settle at $0.",
            "Person search consumes 1 credit per person returned in `data[]` (capped by `limit`, default 10); empty search results settle at $0.",
            "Errors return `{ status, error: { type, message } }` (401 returns an empty body) and settle at $0.",
        ],
    },
    auth: { inject: presets.auth.header("X-API-Key") },
    request: {
        baseUrl: "https://www.nymeria.io/api",
        headers: { Accept: "application/json" },
    },
    timeouts: { requestMs: 30_000, runMs: 35_000 },
    usage: {
        credits: {
            default: {
                label: "Nymeria credits",
                description:
                    "Nymeria API credits (Starter plan: $39 per 100 credits = $0.39/credit).",
            },
        },
        /** Generic quantities default (D27): PER_UNIT (search) counts records
         *  in `data[]`; flat enrichment/verification endpoints count nothing.
         *  A 200 search with `data: []` yields 0 records -> 0 credits. */
        evidence: ({ data, utils }) => {
            if (data.usage.model.kind !== "PER_UNIT") return { counts: {} };
            const records = utils.json.optionalLen(data.output, "$.data") ?? 0;
            return { counts: { [data.usage.model.unit]: records } };
        },
    },
    output: {
        /** Nymeria errors carry `{ status, error: { type, message } }` (401 has no body).
         *  Vendor non-2xx is DATA — the engine zero-bills it. */
        fromError: ({ data, utils }) => {
            const message = utils.json.optionalGet(
                data.output,
                "$.error.message",
            );
            const code = utils.json.optionalGet(data.output, "$.error.type");
            return {
                message: typeof message === "string" && message !== ""
                    ? message
                    : "Nymeria API error",
                ...(typeof code === "string" && code !== "" ? { code } : {}),
                raw: data.output,
            };
        },
    },
});

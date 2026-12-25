import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";

/** The identifiers POST /utility/clean normalizes (OpenAPI
 *  `FieldCleanRequest`): person fields, then company fields. */
const zCleanFields = z.object({
    email: z.string().optional(),
    phone: z.string().optional(),
    full_name: z.string().optional(),
    first_name: z.string().optional(),
    last_name: z.string().optional(),
    state: z.string().optional(),
    country: z.string().optional(),
    social_url: z.string().optional(),
    school: z.string().optional(),
    company: z.string().optional(),
    domain: z.string().optional(),
    linkedin_company_url: z.string().optional(),
    ticker_symbol: z.string().optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Clean Identifiers",
        summary:
            "Normalize emails, phones, names, domains and company names. Free.",
        description: "Normalize person and company identifiers into the form " +
            "Data Legion records use: 'John.Doe+tag@gmail.com', a phone in " +
            "any layout, 'https://www.Google.com/about'. Useful before a " +
            "search filter; enrichment cleans its own inputs.",
        docsUrl: "https://www.datalegion.ai/docs/api-reference/utility-clean",
        categories: ["data-processing"],
        notes: ["Send at least one field. Limited to 100 requests per minute."],
    },
    request: { method: "POST", path: "/utility/clean" },
    input: {
        schema: {
            body: z.object({
                fields: zCleanFields.describe(
                    "The values to clean, keyed by field name.",
                ),
                default_region: z.string().regex(/^[A-Z]{2}$/).describe(
                    "ISO 3166-1 alpha-2 region for phone numbers without a " +
                        "country code. Defaults to US.",
                ).optional(),
            }).strict(),
        },
    },
    usage: {
        model: { kind: UsageModelKind.FREE },
        // the provider's per-record quantities do not apply to a free call
        estimate: () => ({ counts: {} }),
        evidence: () => ({ counts: {} }),
    },
});

import { z } from "zod";

/**
 * POST /people/bulk_match request body — the vendor mirror
 * (docs.apollo.io/reference/bulk-people-enrichment). Enriches up to 10
 * person identifier objects in `details`. The binding in endpoint.ts adds
 * OUR "at least one identifier per detail" rule as a union and omits the
 * asynchronous phone/waterfall/webhook channels (design D2, matching
 * `people-match`).
 */
export const zPeopleBulkMatchDetail = z.object({
    first_name: z.string().min(1).describe(
        "First name; typically used with last_name.",
    ).optional(),
    last_name: z.string().min(1).describe(
        "Last name; typically used with first_name.",
    ).optional(),
    name: z.string().min(1).describe(
        "Full name (first and last separated by a space); replaces " +
            "first_name + last_name.",
    ).optional(),
    email: z.string().min(1).describe("Email address.").optional(),
    hashed_email: z.string().regex(/^([A-Fa-f0-9]{32}|[A-Fa-f0-9]{64})$/)
        .describe("MD5 or SHA-256 hash of the email address.").optional(),
    organization_name: z.string().min(1).describe(
        "Employer name, current or previous.",
    ).optional(),
    domain: z.string().min(1).describe(
        "Employer domain, current or previous (no www. or @), e.g. " +
            "'apollo.io'.",
    ).optional(),
    id: z.string().min(1).describe(
        "Apollo person id (from People Search).",
    ).optional(),
    linkedin_url: z.string().regex(/^https?:\/\/\S+$/).describe(
        "LinkedIn profile URL.",
    ).optional(),
}).strict();

export const zPeopleBulkMatchBody = z.object({
    details: z.array(zPeopleBulkMatchDetail).min(1).max(10).describe(
        "Up to 10 person identifier objects to match and enrich in one request.",
    ),
    reveal_personal_emails: z.boolean().describe(
        "Also return personal emails (not revealed for people in " +
            "GDPR-compliant regions). Default false.",
    ).optional(),
    reveal_phone_number: z.boolean().describe(
        "Also return phone numbers, delivered asynchronously to webhook_url " +
            "or by polling. Default false.",
    ).optional(),
    webhook_url: z.string().regex(/^https:\/\/\S+$/).describe(
        "Where Apollo delivers asynchronous phone or waterfall results.",
    ).optional(),
    poll_only: z.boolean().describe(
        "Receive asynchronous results by polling instead of a webhook.",
    ).optional(),
    run_waterfall_email: z.boolean().describe(
        "Run email waterfall enrichment across configured vendors (asynchronous).",
    ).optional(),
    run_waterfall_phone: z.boolean().describe(
        "Run phone waterfall enrichment across configured vendors (asynchronous).",
    ).optional(),
}).strict();

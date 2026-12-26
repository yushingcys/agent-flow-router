import { z } from "zod";
import { zIdentifier } from "../../../schema/common.ts";

export const zEnrichmentType = z.object({
    getWorkEmails: z.boolean().describe("Look for work emails (default true).")
        .optional(),
    getPersonalEmails: z.boolean().describe(
        "Look for personal emails (default false).",
    ).optional(),
    getPhoneNumbers: z.boolean().describe(
        "Look for phone numbers (default false).",
    ).optional(),
}).strict();

/** POST /v1/contact-details/lite body (spec `liteContactReveal`). */
export const zContactLiteBody = z.object({
    input: z.discriminatedUnion("mode", [
        z.object({
            mode: z.literal("linkedin"),
            linkedinIdentifier: z.string().min(1).describe(
                "LinkedIn profile URL, slug or URN.",
            ),
            fullName: z.string().min(1).describe(
                "Full name. Improves match accuracy.",
            ).optional(),
        }).strict(),
        z.object({
            mode: z.literal("name-domain"),
            fullName: z.string().min(1).describe("Full name."),
            companyDomain: z.string().min(1).describe(
                "Company domain, e.g. acme.com.",
            ),
        }).strict(),
    ]).describe(
        "Who to look up: by LinkedIn profile, or by name and company " +
            "domain.",
    ),
    enrichmentType: zEnrichmentType.optional(),
    company: zIdentifier([
        "linkedinUrl",
        "linkedinSlug",
        "linkedinOrgId",
        "domain",
    ]).describe(
        "The person's current company. Work emails on another domain " +
            "then go to unmatchedWorkEmails.",
    ).optional(),
    patience: z.enum(["MINIMUM", "LOW", "MEDIUM", "HIGH", "EXTREME", "MAXIMUM"])
        .describe(
            "How long to wait for deliverability checks on a contact that " +
                "was found. Higher is slower and more accurate.",
        ).optional(),
}).strict();

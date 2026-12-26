import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zContactLiteBody, zEnrichmentType } from "./schema/inputs.ts";

/** POST /v1/contact-details/lite - emails and phones, the low-cost tier. */
export default defineEndpoint({
    meta: {
        displayName: "Find Email and Phone",
        summary: "Find a person's work email, personal email or phone from " +
            "LinkedIn or a name and domain.",
        description:
            "Look up contact details for one person, by LinkedIn profile " +
            "or by full name and company domain. Choose which kinds to " +
            "look for with enrichmentType. Each email at " +
            "output.profile.emails comes with its type, validation status " +
            "and deliverability score; phone numbers are at " +
            "output.profile.phoneNumbers. This is Fiber's low-cost tier: " +
            "it can miss contacts its dearer tiers find.",
        docsUrl: "https://api.fiber.ai/ai-docs/liteContactReveal.md",
        categories: ["people-enrichment"],
        notes: [
            "1 credit per kind of email found (work, personal) and 2 " +
            "credits when a phone is found; nothing found is free.",
            "Work emails on another domain than the person's current " +
            "company are listed apart, in unmatchedWorkEmails.",
        ],
    },
    request: { method: "POST", path: "/contact-details/lite" },
    input: {
        schema: {
            body: zContactLiteBody.extend({
                // the vendor's own defaults: work emails only
                enrichmentType: zEnrichmentType.extend({
                    getWorkEmails: zEnrichmentType.shape.getWorkEmails.unwrap()
                        .default(true),
                    getPersonalEmails: zEnrichmentType.shape.getPersonalEmails
                        .unwrap().default(false),
                    getPhoneNumbers: zEnrichmentType.shape.getPhoneNumbers
                        .unwrap().default(false),
                }).prefault({}),
            }),
        },
    },
    timeouts: { requestMs: 120_000, runMs: 125_000 },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                email: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "email reveals",
                    description: "one per kind of email found (work, personal)",
                    consumes: { credit: "default", amount: 1 },
                },
                phone: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "phone reveals",
                    consumes: { credit: "default", amount: 2 },
                },
            },
        },
        estimate: ({ data }) => {
            const want = data.input.body.enrichmentType;
            return {
                counts: {
                    email: (want.getWorkEmails ? 1 : 0) +
                        (want.getPersonalEmails ? 1 : 0),
                    phone: want.getPhoneNumbers ? 1 : 0,
                },
            };
        },
        evidence: ({ data, utils }) => {
            const emails = utils.json.optionalGet(
                data.output,
                "$.output.profile.emails",
            );
            const types = (Array.isArray(emails) ? emails : []).map((email) =>
                utils.json.optionalGet(email, "$.type")
            );
            const phones = utils.json.optionalLen(
                data.output,
                "$.output.profile.phoneNumbers",
            ) ?? 0;
            return {
                counts: {
                    email: (types.includes("work") ? 1 : 0) +
                        (types.includes("personal") ? 1 : 0),
                    phone: phones > 0 ? 1 : 0,
                },
            };
        },
    },
});

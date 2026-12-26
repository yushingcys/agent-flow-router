import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zPersonContactEnrichBody } from "./schema/inputs.ts";

/** POST /person/contact/enrich — enrich business emails, personal emails, and phone numbers. */
export default defineEndpoint({
    meta: {
        displayName: "Find Contact Details",
        summary:
            "Find work emails, personal emails, and phone numbers of up to 25 people.",
        description:
            "Retrieve business emails, personal emails, and phone numbers " +
            "from Crustdata (API `2025-11-01`) for up to 25 people per call " +
            "by `professional_network_profile_urls`, `business_emails`, or " +
            "`crustdata_person_ids`. Restrict requested contact groups with " +
            "`fields` to pay only for the channels you need, and set " +
            "`verified: true` to validate business email deliverability.",
        docsUrl: "https://docs.crustdata.com/docs/api/person-contact-enrich",
        categories: ["people-enrichment"],
        notes: [
            "Provide exactly one identifier array: `professional_network_profile_urls`, `business_emails`, or `crustdata_person_ids` (up to 25 items).",
            "Billed per matched person by requested contact types: business emails 1 credit (+0.5 with `verified: true`), personal emails 2 credits, phone numbers 2 credits (up to 5.5 credits when all are requested; unmatched records draw 0). Settled from `x-credits-used` when present.",
        ],
    },
    endpoint: "/person/contact/enrich",
    request: { method: "POST", path: "/person/contact/enrich" },
    input: { schema: { body: zPersonContactEnrichBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "0.01 credits",
            consumes: { credit: "default", amount: 0.01 },
        },
        estimate: ({ data }) => {
            const b = data.input.body;
            const list = b.professional_network_profile_urls ??
                b.business_emails ?? b.crustdata_person_ids ?? [];
            const people = list.length > 0 ? list.length : 1;
            const fields = b.fields;
            let perPersonCents = 0;
            if (fields === undefined || fields.includes("contact")) {
                perPersonCents = 500 + (b.verified === true ? 50 : 0);
            } else {
                const biz = fields.some((f) =>
                    f === "contact.business_emails" ||
                    f.startsWith("contact.business_emails.")
                );
                const personal = fields.some((f) =>
                    f === "contact.personal_emails" ||
                    f.startsWith("contact.personal_emails.")
                );
                const phone = fields.some((f) =>
                    f === "contact.phone_numbers" ||
                    f === "contact.phone_numbers_info" ||
                    f.startsWith("contact.phone_numbers")
                );
                if (biz) {
                    perPersonCents += 100 + (b.verified === true ? 50 : 0);
                }
                if (personal) perPersonCents += 200;
                if (phone) perPersonCents += 200;
                if (perPersonCents === 0) perPersonCents = 100;
            }
            return { counts: { CREDIT: people * perPersonCents } };
        },
        evidence: ({ data, utils }) => {
            const headerCredits = utils.json.optionalGet(
                data.lifecycle?.state ?? null,
                "$.data.actualCredits",
            );
            if (typeof headerCredits === "number") {
                return { counts: { CREDIT: Math.round(headerCredits * 100) } };
            }
            let matches = 0;
            if (Array.isArray(data.output)) {
                for (const item of data.output) {
                    const count = utils.json.optionalLen(item, "$.matches");
                    if (count !== undefined) {
                        matches += count;
                    } else if (item !== null && typeof item === "object") {
                        matches += 1;
                    }
                }
            }
            return { counts: { CREDIT: matches * 100 } };
        },
    },
});

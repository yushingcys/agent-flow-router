import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import {
    zPeopleBulkMatchBody,
    zPeopleBulkMatchDetail,
} from "./schema/inputs.ts";

const zDetailWithIdentifier = z.union([
    zPeopleBulkMatchDetail.required({ first_name: true }),
    zPeopleBulkMatchDetail.required({ last_name: true }),
    zPeopleBulkMatchDetail.required({ name: true }),
    zPeopleBulkMatchDetail.required({ email: true }),
    zPeopleBulkMatchDetail.required({ hashed_email: true }),
    zPeopleBulkMatchDetail.required({ organization_name: true }),
    zPeopleBulkMatchDetail.required({ domain: true }),
    zPeopleBulkMatchDetail.required({ id: true }),
    zPeopleBulkMatchDetail.required({ linkedin_url: true }),
]).describe(
    "Provide at least one person identifier: first_name, last_name, name, " +
        "email, hashed_email, organization_name, domain, id, or linkedin_url.",
);

// Omit asynchronous phone/waterfall/webhook channels just like people-match
// (design D2), and require at least one identifier on every detail entry.
const zBulkMatchInput = zPeopleBulkMatchBody.omit({
    reveal_phone_number: true,
    webhook_url: true,
    poll_only: true,
    run_waterfall_email: true,
    run_waterfall_phone: true,
}).extend({
    details: z.array(zDetailWithIdentifier).min(1).max(10).describe(
        "Up to 10 person identifier objects to match and enrich in one request.",
    ),
});

export default defineEndpoint({
    meta: {
        displayName: "Apollo Bulk People Enrichment",
        summary:
            "Enrich up to 10 people in one call — verified work emails, titles, employers, and employment history.",
        description: "Resolve up to 10 people at once from any combination " +
            "of email, name plus company/domain, LinkedIn URL, or Apollo " +
            "person id into full profiles: verified work email, job title, " +
            "seniority, department, employment history, location, and " +
            "current employer firmographics. The returned matches array " +
            "aligns positionally with details (null or match_confidence " +
            "none when no profile was enriched). Phone numbers and " +
            "asynchronous waterfall reveals are not carried by this endpoint.",
        docsUrl: "https://docs.apollo.io/reference/bulk-people-enrichment",
        categories: ["people-enrichment"],
        notes: [
            "Accepts 1 to 10 entries in details per request.",
            "Charged 1 credit per person where credit-consuming data is found: null entries or match_confidence none with no email draw nothing.",
            "Personal emails are not revealed for people in GDPR-compliant regions; reveal_personal_emails adds no credit surcharge on Apollo's published rate card.",
        ],
    },
    request: { method: "POST", path: "/people/bulk_match" },
    input: {
        schema: {
            body: zBulkMatchInput,
        },
    },
    usage: {
        /** 1 credit per matched person — matches `people-match` verbatim
         *  (https://docs.apollo.io/docs/api-pricing, design D2/D3). */
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "matched people",
            description: "people Apollo matched with demographics or an email",
            consumes: { credit: "default", amount: 1 },
        },
        estimate: ({ data }) => ({
            counts: { RESULT: data.input.body.details.length },
        }),
        /** Mirrors `people-match` per element of `$.matches`: non-null
         *  records bill when `match_confidence` is present and not `"none"`
         *  (or 0), or when a non-empty `email` is returned. */
        evidence: ({ data, utils }) => {
            const matches = utils.json.optionalGet(data.output, "$.matches");
            if (!Array.isArray(matches)) {
                return { counts: { RESULT: 0 } };
            }
            let count = 0;
            for (const person of matches) {
                if (
                    person === null || person === undefined ||
                    typeof person !== "object" || Array.isArray(person)
                ) {
                    continue;
                }
                const confidence = utils.json.optionalGet(
                    person,
                    "$.match_confidence",
                );
                const email = utils.json.optionalGet(person, "$.email");
                const matched = (typeof confidence === "string" &&
                    confidence !== "none") ||
                    (typeof confidence === "number" && confidence > 0) ||
                    (typeof email === "string" && email !== "");
                if (matched) count += 1;
            }
            return { counts: { RESULT: count } };
        },
    },
});

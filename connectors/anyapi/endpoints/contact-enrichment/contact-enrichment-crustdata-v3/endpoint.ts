// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Contact Enrichment - Crustdata v3",
        summary:
            "Find one person's business emails, personal emails, and phone numbers from a LinkedIn profile URL or a business email, with a deliverability status on every email.",
        description:
            "Find one person's business emails, personal emails, and phone numbers from a LinkedIn profile URL or a business email, with a deliverability status on every email. Billed only when the person is found.",
        docsUrl: "https://getanyapi.com/api/contact-enrichment/crustdata-v3",
        categories: ["people-enrichment"],
        notes: ["Send exactly one of: linkedinUrl, email."],
    },
    endpoint: "/contact_enrichment.crustdata_v3",
    request: {
        method: "POST",
        path: "/v1/run/contact_enrichment.crustdata_v3",
    },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            consumes: { credit: "default", amount: 0.24 },
            label: "person found",
        },
        estimate: ({ data }) => ({ counts: { RESULT: 1 } }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: utils.json.optionalNum(data.output, "$.costUsd") === 0
                    ? 0
                    : 1,
            },
        }),
    },
});

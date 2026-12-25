// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Contact Enrichment - Aviato",
        summary:
            "Find one person's work and personal email addresses from a LinkedIn profile URL or an Aviato person id.",
        description:
            "Find one person's work and personal email addresses from a LinkedIn profile URL or an Aviato person id. Billed only when an email is found.",
        docsUrl: "https://getanyapi.com/api/contact-enrichment/aviato",
        categories: ["people-enrichment"],
        notes: ["Send at least one of: linkedinUrl, personId."],
    },
    endpoint: "/contact_enrichment.aviato",
    request: { method: "POST", path: "/v1/run/contact_enrichment.aviato" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            consumes: { credit: "default", amount: 0.096 },
            label: "email found",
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

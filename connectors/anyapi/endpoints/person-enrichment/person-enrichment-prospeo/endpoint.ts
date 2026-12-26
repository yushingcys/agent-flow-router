// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Person Enrichment - Prospeo",
        summary:
            "Enrich one person into work email, mobile phone, full job history and employer firmographics from a LinkedIn URL, an email, or a name plus company domain.",
        description:
            "Enrich one person into work email, mobile phone, full job history and employer firmographics from a LinkedIn URL, an email, or a name plus company domain. Revealing the mobile number with enrichMobile costs extra, charged to your balance only when a mobile number is found. A call paid on its own with x402 pays the quoted price, mobile charge included, whether or not a number is found.",
        docsUrl: "https://getanyapi.com/api/person-enrichment/prospeo",
        categories: ["people-enrichment"],
        notes: [
            "Send at least one of: linkedinUrl, email, personId, firstName + lastName + companyWebsite, firstName + lastName + companyName, fullName + companyWebsite, fullName + companyName.",
        ],
    },
    endpoint: "/person_enrichment.prospeo",
    request: { method: "POST", path: "/v1/run/person_enrichment.prospeo" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                call: {
                    kind: UsageModelKind.PER_CALL,
                    consumes: { credit: "default", amount: 0.066 },
                    label: "base fee",
                },
                mobile: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    consumes: { credit: "default", amount: 0.5892 },
                    label: "revealed mobile number",
                },
            },
        },
        estimate: ({ data }) => ({
            counts: { mobile: data.input.body.enrichMobile ? 1 : 0 },
        }),
        evidence: ({ data }) => ({
            counts: { mobile: data.input.body.enrichMobile ? 1 : 0 },
        }),
    },
});

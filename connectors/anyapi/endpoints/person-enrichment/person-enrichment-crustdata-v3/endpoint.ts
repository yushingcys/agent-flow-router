// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Person Enrichment - Crustdata v3",
        summary:
            "Enrich one person from a LinkedIn profile URL or a business email: profile, headline, location, skills, current and past roles with the employer's domain, education, social handles, and GitHub prof...",
        description:
            "Enrich one person from a LinkedIn profile URL or a business email: profile, headline, location, skills, current and past roles with the employer's domain, education, social handles, and GitHub profiles. Contact details are sold separately by Contact Enrichment - Crustdata v3.",
        docsUrl: "https://getanyapi.com/api/person-enrichment/crustdata-v3",
        categories: ["people-enrichment"],
        notes: ["Send exactly one of: linkedinUrl, email."],
    },
    endpoint: "/person_enrichment.crustdata_v3",
    request: { method: "POST", path: "/v1/run/person_enrichment.crustdata_v3" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.096 },
            label: "request",
        },
    },
});

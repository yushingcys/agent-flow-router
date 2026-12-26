// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Person Enrichment - People Data Labs",
        summary:
            "Enrich one person into work email, personal emails, mobile phone, full work history, education and employer firmographics from any identifier People Data Labs can match on.",
        description:
            "Enrich one person into work email, personal emails, mobile phone, full work history, education and employer firmographics from any identifier People Data Labs can match on.",
        docsUrl: "https://getanyapi.com/api/person-enrichment/peopledatalabs",
        categories: ["people-enrichment"],
        notes: [
            "Send at least one of: profile, email, phone, emailHash, linkedinId, pdlId, name, firstName + lastName.",
        ],
    },
    endpoint: "/person_enrichment.peopledatalabs",
    request: {
        method: "POST",
        path: "/v1/run/person_enrichment.peopledatalabs",
    },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.24 },
            label: "request",
        },
    },
});

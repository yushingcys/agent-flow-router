// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Person Enrichment - Aviato",
        summary:
            "Enrich one person into work history with every position held, education, degrees, location, skills, social profiles, LinkedIn following and investor profile from a LinkedIn profile URL or an Aviato...",
        description:
            "Enrich one person into work history with every position held, education, degrees, location, skills, social profiles, LinkedIn following and investor profile from a LinkedIn profile URL or an Aviato person id. Emails are not included; get them with Contact Enrichment - Aviato.",
        docsUrl: "https://getanyapi.com/api/person-enrichment/aviato",
        categories: ["people-enrichment"],
        notes: ["Send at least one of: linkedinUrl, personId."],
    },
    endpoint: "/person_enrichment.aviato",
    request: { method: "POST", path: "/v1/run/person_enrichment.aviato" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.06 },
            label: "request",
        },
    },
});

import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zNymeriaPersonEnrichQueryParams } from "./schema/inputs.ts";

/** GET /v4/person/enrich — enrich one person from a profile URL, LinkedIn ID, or email. */
export default defineEndpoint({
    meta: {
        displayName: "Enrich Person",
        summary:
            "Enrich a person from a LinkedIn/social URL, numeric LinkedIn ID, or email to get contact details and cross-platform social profiles.",
        description:
            "Resolve one person via Nymeria API v4 using a profile URL, " +
            "numeric LinkedIn ID, or email address. Returns verified work " +
            "and personal emails, mobile phone numbers, job title/company, " +
            "location, and linked social profiles (`profiles[]`). Consumes 1 " +
            "credit when a match is returned; 404 (no match or missing " +
            "`require` fields) costs 0 credits.",
        docsUrl: "https://www.nymeria.io/docs",
        categories: ["people-enrichment"],
    },
    request: { method: "GET", path: "/v4/person/enrich" },
    input: { schema: { queryParams: zNymeriaPersonEnrichQueryParams } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "person match",
            consumes: { credit: "default", amount: 1 },
        },
    },
});

import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zOrganizationsBulkEnrichBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "Apollo Bulk Organization Enrichment",
        summary:
            "Enrich up to 10 companies at once by domain with firmographics, headcount, funding, and technology data.",
        description: "Resolve up to 10 bare company domains in a single " +
            "request into complete firmographic profiles: industry, employee " +
            "count and departmental breakdown, annual revenue, funding " +
            "rounds and investors, technology stack, headquarters address, " +
            "corporate phone, and social links. The returned organizations " +
            "array preserves input position, placing null where a domain " +
            "could not be matched. Available on Apollo's Free plan as well " +
            "as paid tiers.",
        docsUrl:
            "https://docs.apollo.io/reference/bulk-organization-enrichment",
        categories: ["company-enrichment"],
        notes: [
            "Works on Apollo's Free plan as well as paid plans.",
            "Accepts up to 10 bare domains per request (omit protocol, www., and paths).",
            "Unmatched domains return as null entries in organizations and draw 0 credits.",
        ],
    },
    request: { method: "POST", path: "/organizations/bulk_enrich" },
    input: {
        schema: {
            body: zOrganizationsBulkEnrichBody,
        },
    },
    usage: {
        /** 1 credit per matched organization in `$.organizations` —
         *  https://docs.apollo.io/docs/api-pricing; unmatched (`null`)
         *  entries draw nothing. */
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "matched companies",
            description: "companies Apollo matched to the requested domains",
            consumes: { credit: "default", amount: 1 },
        },
        estimate: ({ data }) => ({
            counts: { RESULT: data.input.body.domains.length },
        }),
        evidence: ({ data, utils }) => {
            const orgs = utils.json.optionalGet(data.output, "$.organizations");
            if (!Array.isArray(orgs)) {
                return { counts: { RESULT: 0 } };
            }
            let matched = 0;
            for (const org of orgs) {
                if (
                    org !== null && org !== undefined &&
                    typeof org === "object" && !Array.isArray(org)
                ) {
                    matched += 1;
                }
            }
            return { counts: { RESULT: matched } };
        },
    },
});

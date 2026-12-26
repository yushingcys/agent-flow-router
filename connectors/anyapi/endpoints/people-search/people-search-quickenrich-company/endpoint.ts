// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI People Search - QuickEnrich Company Contacts",
        summary:
            "Find people at a company by domain: contacts with work emails and direct phone numbers where known, up to 20 per page.",
        description:
            "Find people at a company by domain: contacts with work emails and direct phone numbers where known, up to 20 per page. Coverage is strongest for small and local businesses.",
        docsUrl: "https://getanyapi.com/api/people-search/quickenrich-company",
        categories: ["people-enrichment"],
    },
    endpoint: "/people_search.quickenrich_company",
    request: {
        method: "POST",
        path: "/v1/run/people_search.quickenrich_company",
    },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                call: {
                    kind: UsageModelKind.PER_CALL,
                    consumes: { credit: "default", amount: 0.0012 },
                    label: "base fee",
                },
                results: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    consumes: { credit: "default", amount: 0.00672 },
                    label: "results",
                },
            },
        },
        estimate: ({ data }) => ({ counts: { results: 20 } }),
        evidence: ({ data, utils }) => ({
            counts: {
                results: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    20,
                ),
            },
        }),
    },
});

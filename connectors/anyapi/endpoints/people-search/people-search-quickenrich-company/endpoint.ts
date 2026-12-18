// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI People Search - QuickEnrich Company Contacts",
        summary:
            "List the known contacts at one company domain, with work emails and direct phone lines where they are held.",
        description:
            "List the known contacts at one company domain, with work emails and direct phone lines where they are held. Returns up to 20 people per page for a flat per-request price. Coverage is strongest for small and local businesses.",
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
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0072 },
            label: "request",
        },
    },
});

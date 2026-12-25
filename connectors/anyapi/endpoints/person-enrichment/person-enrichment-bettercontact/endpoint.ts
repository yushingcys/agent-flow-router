// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Person Enrichment - BetterContact",
        summary:
            "Run one contact through BetterContact's email waterfall from a name plus company domain or a LinkedIn URL, and get the winning address with its deliverability verdict, the provider that found it, a...",
        description:
            "Run one contact through BetterContact's email waterfall from a name plus company domain or a LinkedIn URL, and get the winning address with its deliverability verdict, the provider that found it, and the employer record. Only a matched contact is billable.",
        docsUrl: "https://getanyapi.com/api/person-enrichment/bettercontact",
        categories: ["people-enrichment"],
        notes: ["Send at least one of: companyDomain, company, linkedinUrl."],
    },
    endpoint: "/person_enrichment.bettercontact",
    request: {
        method: "POST",
        path: "/v1/run/person_enrichment.bettercontact",
    },
    input: { schema: { body: zBody, queryParams: zQuery } },
    timeouts: { requestMs: 300_000, runMs: 300_000 },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            consumes: { credit: "default", amount: 0.0828 },
            label: "contact matched",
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

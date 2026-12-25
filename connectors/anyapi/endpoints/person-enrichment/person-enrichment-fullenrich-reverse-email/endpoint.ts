// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Reverse Email Lookup - FullEnrich",
        summary:
            "Turn up to 99 email addresses into the people behind them: name, headline, location, LinkedIn profile, current title and seniority, full employment history, education, languages and skills, plus th...",
        description:
            "Turn up to 99 email addresses into the people behind them: name, headline, location, LinkedIn profile, current title and seniority, full employment history, education, languages and skills, plus the employer record. Only the addresses it resolves are returned, and only those are billed.",
        docsUrl:
            "https://getanyapi.com/api/person-enrichment/fullenrich-reverse-email",
        categories: ["people-enrichment"],
    },
    endpoint: "/person_enrichment.fullenrich_reverse_email",
    request: {
        method: "POST",
        path: "/v1/run/person_enrichment.fullenrich_reverse_email",
    },
    input: { schema: { body: zBody, queryParams: zQuery } },
    timeouts: { requestMs: 300_000, runMs: 300_000 },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            consumes: { credit: "default", amount: 0.1008 },
            label: "results",
        },
        estimate: ({ data }) => ({
            counts: { RESULT: Math.min(data.input.body.contacts.length, 99) },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    99,
                ),
            },
        }),
    },
});

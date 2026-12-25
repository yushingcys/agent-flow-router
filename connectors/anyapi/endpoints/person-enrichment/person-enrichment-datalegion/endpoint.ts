// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Person Enrichment - Data Legion",
        summary:
            "Enrich one person from an email, a phone number or a social profile URL into Data Legion's premium profile with contact data: emails, phone numbers, location, age and sex, plus current job and empl...",
        description:
            "Enrich one person from an email, a phone number or a social profile URL into Data Legion's premium profile with contact data: emails, phone numbers, location, age and sex, plus current job and employer, seniority, job function, decision-maker flag, years of experience, work history, education, certifications, skills and social profiles.",
        docsUrl: "https://getanyapi.com/api/person-enrichment/datalegion",
        categories: ["people-enrichment"],
        notes: ["Send exactly one of: email, phone, socialUrl."],
    },
    endpoint: "/person_enrichment.datalegion",
    request: { method: "POST", path: "/v1/run/person_enrichment.datalegion" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                call: {
                    kind: UsageModelKind.PER_CALL,
                    consumes: { credit: "default", amount: 0.00006 },
                    label: "base fee",
                },
                results: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    consumes: { credit: "default", amount: 0.096 },
                    label: "results",
                },
            },
        },
        estimate: ({ data }) => ({ counts: { results: 1 } }),
        evidence: ({ data, utils }) => ({
            counts: {
                results: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    1,
                ),
            },
        }),
    },
});

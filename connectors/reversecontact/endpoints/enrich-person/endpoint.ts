import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zEnrichPersonBody } from "./schema/inputs.ts";
import { z } from "zod";

/** POST /v2/enrich/persons - a person from an email or identifiers. */
export default defineEndpoint({
    meta: {
        displayName: "Enrich Person",
        summary: "Turn an email, or a name and company, into a full " +
            "professional profile.",
        description:
            "Reverse email lookup and person enrichment. Resolve a person " +
            "from any combination of email, first name, last name and " +
            "company domain or name. Returns the matched person's full " +
            "profile (headline, current position, experience, education, " +
            "skills, languages, location, LinkedIn URL) under " +
            "data.person, plus other candidates under " +
            "data.alternativePersons. If you already have the LinkedIn " +
            "URL, /v2/fetch/persons is cheaper.",
        docsUrl: "https://docs.reversecontact.com/endpoints/enrich-person",
        categories: ["people-enrichment"],
        notes: [
            "5 credits when a person is found, full profile included; a " +
            "miss (404) is free.",
            "data.isFullProfile is false when only identity and current " +
            "role could be returned.",
            "A disposable email domain is rejected with 422.",
        ],
    },
    request: { method: "POST", path: "/v2/enrich/persons" },
    input: {
        schema: {
            body: z.union([
                zEnrichPersonBody.required({ email: true }),
                zEnrichPersonBody.required({ firstName: true }),
                zEnrichPersonBody.required({ lastName: true }),
                zEnrichPersonBody.required({ companyDomain: true }),
                zEnrichPersonBody.required({ companyName: true }),
            ]).describe(
                "Provide at least one field; an email, or a name with a company, matches best.",
            ),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "people found",
            description: "a person matched, full profile included",
            consumes: { credit: "default", amount: 5 },
        },
        estimate: () => ({ counts: { RESULT: 1 } }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: utils.json.optionalGet(data.output, "$.data.person")
                    ? 1
                    : 0,
            },
        }),
    },
});

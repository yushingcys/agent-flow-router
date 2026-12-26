import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { discoverNotes, zDiscoverBody } from "../../schema/search.ts";

/** POST /person/discover billed as the Person Base (No PII) product (provider docs). */
export default defineEndpoint({
    meta: {
        displayName: "Person Base (No PII) Discover (Beta)",
        summary:
            "Find people from a plain-English description (Person Base (No PII) fields).",
        description:
            "Describe the people to find in plain English (role, employer, past employer, industry, skills), or ask for people like one identified by LinkedIn URL or email, and get matching records. Each record carries job, employer, work history, education, skills and social profiles, with no contact data. Location filters need a contact-data product. For exact control use the matching /person/search endpoint.",
        docsUrl:
            "https://www.datalegion.ai/docs/api-reference/person-discovery",
        categories: ["people-enrichment"],
        notes: [
            ...discoverNotes,
            "The API key's account must hold the Person Base (No PII) product: the " +
            "response carries that account product's fields and draws " +
            "its credits.",
        ],
    },
    endpoint: "/person/discover/base/no-pii",
    request: { method: "POST", path: "/person/discover" },
    input: { schema: { body: zDiscoverBody.required({ limit: true }) } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "records returned",
            consumes: { credit: "person_base", amount: 1 },
        },
        estimate: ({ data }) => ({
            counts: { RESULT: data.input.body.limit },
        }),
    },
});

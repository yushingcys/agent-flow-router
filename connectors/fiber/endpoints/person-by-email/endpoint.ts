import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zPersonByEmailBody } from "./schema/inputs.ts";

/** POST /v1/email-to-person/single - the person behind an email. */
export default defineEndpoint({
    meta: {
        displayName: "Reverse Email Lookup",
        summary: "Find the LinkedIn profile behind a work or personal email " +
            "address.",
        description:
            "Give one email address and get the matching LinkedIn profile " +
            "at output.data, best match first, with name, headline, " +
            "experience, education, skills and location. Works for work " +
            "and personal addresses. If you also know the person's name " +
            "or company, /kitchen-sink/person takes every signal and " +
            "matches better.",
        docsUrl: "https://api.fiber.ai/ai-docs/reverseEmailLookup.md",
        categories: ["people-enrichment", "linkedin"],
        notes: [
            "2 credits when a person is found.",
            "output.rejection explains an address that has no person " +
            "behind it (disposable, role-based, anonymous relay); those " +
            "are free.",
            "A recent not-found answer is served again for free; set " +
            "refreshNotFoundResults to search anew, which Fiber may " +
            "charge even when it still finds nothing.",
        ],
    },
    request: { method: "POST", path: "/email-to-person/single" },
    input: { schema: { body: zPersonByEmailBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "people found",
            consumes: { credit: "default", amount: 2 },
        },
        estimate: () => ({ counts: { RESULT: 1 } }),
        // one charge per lookup, however many profiles share the address
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: (utils.json.optionalLen(data.output, "$.output.data") ??
                        0) > 0
                    ? 1
                    : 0,
            },
        }),
    },
});

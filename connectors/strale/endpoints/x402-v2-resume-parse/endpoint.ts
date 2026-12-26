import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `resume-parse`, EUR 0.30. */
export default defineEndpoint({
    meta: {
        displayName: "CV Parser",
        summary:
            "Read a CV from a PDF, file or text: name, contact details, experience, education, skills and certifications.",
        description:
            "Read a CV from a PDF, file or text: name, contact details, experience, education, skills and certifications. Source: Claude API (resume/CV data extraction).",
        categories: ["text-processing"],
    },
    endpoint: "/x402/v2/resume-parse",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "resume-parse",
                inputs: data.input.body ?? {},
                max_price_cents: 30,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.3 },
        },
    },
});

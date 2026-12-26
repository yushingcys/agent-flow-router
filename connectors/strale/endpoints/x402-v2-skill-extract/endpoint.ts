import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `skill-extract`, EUR 0.03. */
export default defineEndpoint({
    meta: {
        displayName: "Skill Extraction",
        summary:
            "Pull skills out of a job description or CV and sort them into technical skills, soft skills, tools, certifications and languages.",
        description:
            "Pull skills out of a job description or CV and sort them into technical skills, soft skills, tools, certifications and languages. Source: Algorithmic (skill taxonomy matching from text, no external data).",
        categories: ["text-processing"],
    },
    endpoint: "/x402/v2/skill-extract",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "skill-extract",
                inputs: data.input.body ?? {},
                max_price_cents: 3,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.03 },
        },
    },
});

import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `skill-gap-analyze`, EUR 0.15. */
export default defineEndpoint({
    meta: {
        displayName: "Skill Gap Analysis",
        summary:
            "Compare the skills a role needs with a candidate's, with fuzzy matching. Returns matched, missing and extra skills and a match score.",
        description:
            "Compare the skills a role needs with a candidate's, with fuzzy matching. Returns matched, missing and extra skills and a match score. Source: Algorithmic (skill comparison analysis, no external data).",
        categories: ["text-processing"],
    },
    endpoint: "/x402/v2/skill-gap-analyze",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "skill-gap-analyze",
                inputs: data.input.body ?? {},
                max_price_cents: 15,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.15 },
        },
    },
});

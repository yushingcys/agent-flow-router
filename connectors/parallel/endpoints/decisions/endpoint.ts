import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zParallelDecisionsBody } from "./schema/inputs.ts";

/** POST /v1/decisions - typed answers from live web evidence. BILLING:
 *  $0.001 per request, up to 100 questions included. */
export default defineEndpoint({
    meta: {
        displayName: "Parallel Decisions",
        summary:
            "Answer typed yes/no, choice and score questions from live web evidence.",
        description: "Ask up to 100 typed questions about one subject and " +
            "get structured answers grounded in live web sources: a " +
            "probability for a statement, one option from a list, or a " +
            "score on ordered levels, each with probabilities and shared " +
            "citations. Useful for lead qualification, classification and " +
            "fact checks.",
        docsUrl: "https://docs.parallel.ai/decisions/decisions-quickstart",
        categories: ["decision-models"],
        notes: [
            "A low 'noul' probability is not proof of false. Use a 'choice' " +
            "with an 'unknown' option when missing evidence matters.",
            "Any question can come back as a `refusal`.",
        ],
    },
    endpoint: "/decisions",
    request: { method: "POST", path: "/v1/decisions" },
    input: { schema: { body: zParallelDecisionsBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

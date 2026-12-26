import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zExaAnswerBody } from "./schema/inputs.ts";

/**
 * Exa POST /answer — LLM-synthesized answer grounded in live Exa search
 * citations ($0.005 per call; settled by provider consolidate from
 * `costDollars.total`).
 */
export default defineEndpoint({
    meta: {
        displayName: "Answer Question with Citations",
        summary: "Answer a question from live web search, with cited sources.",
        description: "Run an Exa web search and synthesize either a direct " +
            "factual answer or a detailed multi-source summary with " +
            "citations. Optionally pass `systemPrompt` to steer tone and " +
            "source preferences, `outputSchema` to return validated " +
            "structured JSON instead of prose, and `text: true` to attach " +
            "the full extracted text of every cited page.",
        docsUrl: "https://exa.ai/docs/reference/answer",
        categories: ["ai-search", "web-search"],
    },
    request: { method: "POST", path: "/answer" },
    timeouts: { requestMs: 60_000, runMs: 60_000 },
    input: {
        schema: {
            body: zExaAnswerBody.extend({
                text: zExaAnswerBody.shape.text.unwrap().default(false),
            }),
        },
        toRequest: ({ data, utils }) => ({
            ...data.input,
            body: utils.json.pluck(data.input.body ?? {}, "$.stream").rest,
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.005 },
            label: "answers",
            description: "synthesized answer with cited web sources",
        },
    },
});

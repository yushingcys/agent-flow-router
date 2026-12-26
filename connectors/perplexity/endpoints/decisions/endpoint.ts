import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zDecisionsBody } from "./schema/inputs.ts";

/**
 * Perplexity POST /v1/decisions - typed answers with probabilities about
 * text and images. Input tokens at the model's rate, output free;
 * web_grounding adds $0.001 per search and $0.0005 per page fetched
 * (https://docs.perplexity.ai/docs/getting-started/pricing, checked
 * 2026-12-25). The response reports counts, not a cost, so the card is the
 * bill.
 */
export default defineEndpoint({
    meta: {
        displayName: "Perplexity Decisions",
        summary:
            "Yes/no, multiple-choice, scored and locate questions answered with probabilities.",
        description: "Ask named questions about text, JSON or images and get " +
            "typed answers instead of prose: noul (probability of yes), " +
            "choice (a probability per option), score (an expected level on " +
            "your rubric) and locate (matching spans with offsets). Mix " +
            "them in one request. Turn on web_grounding to check content " +
            "against live web evidence. Use it to classify, route, grade, " +
            "gate or extract.",
        docsUrl: "https://docs.perplexity.ai/api-reference/decisions-post",
        categories: ["decision-models"],
        notes: [
            "Billing: input tokens only ($0.02 per 1M, $0.01 on flash); " +
            "output is free. web_grounding adds $0.001 per search and " +
            "$0.0005 per page fetched, and its evidence counts as input.",
            "state plus any one question must stay under 256K tokens. " +
            "Questions that do not fit together are answered in groups and " +
            "each group bills state again.",
            "locate needs a v1.3 model and a plain-text state.",
        ],
    },
    request: { method: "POST", path: "/v1/decisions" },
    input: {
        schema: {
            body: zDecisionsBody.extend({
                model: zDecisionsBody.shape.model.unwrap()
                    .default("pplx-decider-v1.3"),
            }),
        },
    },
    timeouts: { requestMs: 120_000, runMs: 120_000 },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                input_token: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.TOKEN,
                    label: "input tokens",
                    description: "$0.02 per 1M input tokens",
                    consumes: { credit: "default", amount: 0.00000002 },
                },
                flash_input_token: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.TOKEN,
                    label: "input tokens (flash)",
                    description: "$0.01 per 1M input tokens",
                    consumes: { credit: "default", amount: 0.00000001 },
                },
                web_search: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "grounding searches",
                    description: "$1.00 per 1,000 searches",
                    consumes: { credit: "default", amount: 0.001 },
                },
                fetch_url: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "page fetches",
                    description: "$0.50 per 1,000 pages fetched",
                    consumes: { credit: "default", amount: 0.0005 },
                },
            },
        },
        /** Text is bounded by its UTF-8 bytes (a token spans at least one)
         *  and an image by its 2,048-tile limit. Grounding adds one search
         *  per question, up to max(10, questions) evidence pages of 2,000
         *  characters, and 40,000 characters for a fetched page. ponytail:
         *  the state re-reads of a request over 256K tokens are not held. */
        estimate: ({ data }) => {
            const body = data.input.body;
            let images = 0;
            const text = JSON.stringify(
                [body.state, body.questions],
                (_key, v) => {
                    if (typeof v !== "string" || !v.startsWith("data:image/")) {
                        return v;
                    }
                    images++;
                    return "";
                },
            );
            let tokens = images * 2048;
            for (const ch of text) {
                const cp = ch.codePointAt(0) ?? 0;
                tokens += cp <= 0x7f
                    ? 1
                    : cp <= 0x7ff
                    ? 2
                    : cp <= 0xffff
                    ? 3
                    : 4;
            }
            const questions = Object.keys(body.questions).length;
            const grounded = body.mode === "web_grounding";
            const fetched = grounded && typeof body.state === "string" &&
                /^https?:\/\/\S+$/.test(body.state.trim());
            if (grounded) tokens += Math.max(10, questions) * 2000;
            if (fetched) tokens += 40_000;
            return {
                counts: {
                    [
                        body.model === "pplx-decider-flash-v1.3"
                            ? "flash_input_token"
                            : "input_token"
                    ]: tokens,
                    ...(grounded ? { web_search: questions } : {}),
                    ...(fetched ? { fetch_url: 1 } : {}),
                },
            };
        },
        evidence: ({ data, utils }) => {
            const [tokens, searches, fetches] = [
                "$.usage.input_tokens",
                "$.usage.tool_calls_details.search_web.invocation",
                "$.usage.tool_calls_details.fetch_url.invocation",
            ].map((path) => utils.json.optionalNum(data.output, path) ?? 0);
            return {
                counts: {
                    [
                        data.input.body.model === "pplx-decider-flash-v1.3"
                            ? "flash_input_token"
                            : "input_token"
                    ]: tokens,
                    ...(searches > 0 ? { web_search: searches } : {}),
                    ...(fetches > 0 ? { fetch_url: fetches } : {}),
                },
            };
        },
    },
});

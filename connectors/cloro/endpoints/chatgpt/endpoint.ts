import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { relay } from "../../schema/relay.ts";
import { zChatgptBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "cloro ChatGPT",
        summary:
            "Get ChatGPT's answer, cited sources, shopping cards, entities and ads for a prompt, in a chosen country.",
        description: "Run a prompt on ChatGPT, as a real user " +
            "in a chosen country, with web search forced on, and get the " +
            "answer as structured JSON: the answer text, the cited sources " +
            "and citation pills, brand entities, and optionally the query " +
            "fan-out, shopping cards with prices and offers, and ads. Use " +
            "it to see whether and how ChatGPT mentions or cites a brand, " +
            "a product or a page. This is the ChatGPT consumer app, not " +
            "the OpenAI API: the answer is what a user sees.",
        docsUrl:
            "https://cloro.dev/docs/api-reference/endpoint/monitor-chatgpt",
        categories: ["ai-search", "geo"],
        notes: [
            "Billing: 5 credits per request, plus 0.5 credits for each " +
            "product whose offers load when shopping is on, plus 2 credits " +
            "when state is set. rawResponse, searchQueries and ads are free.",
        ],
    },
    request: { method: "POST", path: "/monitor/chatgpt" },
    input: { schema: { body: zChatgptBody } },
    // ASYNC RUN. Measured 16–58 s per call, with one call at 91 s and one at 162 s (internal drill,
    // 2026-09-22, and an end-to-end run, 2026-09-23). The run is async on
    // agent-flow's side: start acknowledges it, and the first poll makes the one
    // /v1/monitor call. The poll is the provider's header relay.
    timeouts: { pollMs: 1_000 },
    lifecycle: {
        start: async () => ({ kind: "RUNNING" }),
        poll: relay,
    },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                call: {
                    kind: UsageModelKind.PER_CALL,
                    label: "base fee",
                    description: "5 base credits",
                    consumes: { credit: "default", amount: 5 },
                },
                shopping_product: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "shopping products",
                    description: "products whose offers load (shopping)",
                    consumes: { credit: "default", amount: 0.5 },
                },
                state_targeting: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "state targeting",
                    description: "US state geo-targeting (state is set)",
                    consumes: { credit: "default", amount: 2 },
                },
            },
        },
        /** ponytail: cloro publishes no maximum number of products per
         *  answer, so shopping holds 10; its header settles the real count. */
        estimate: ({ data }) => {
            const body = data.input.body;
            return {
                counts: {
                    ...(body.include?.shopping === true
                        ? { shopping_product: 10 }
                        : {}),
                    ...(body.state !== undefined ? { state_targeting: 1 } : {}),
                },
            };
        },
        evidence: ({ data, utils }) => {
            const body = data.input.body;
            const cards = body.include?.shopping === true
                ? utils.json.optionalGet(data.output, "$.result.shoppingCards")
                : undefined;
            let products = 0;
            for (const card of Array.isArray(cards) ? cards : []) {
                const list = utils.json.optionalGet(card, "$.products");
                for (const product of Array.isArray(list) ? list : []) {
                    const offers = utils.json.optionalLen(product, "$.offers");
                    if (offers !== undefined && offers > 0) products++;
                }
            }
            return {
                counts: {
                    ...(products > 0 ? { shopping_product: products } : {}),
                    ...(body.state !== undefined ? { state_targeting: 1 } : {}),
                },
            };
        },
    },
});

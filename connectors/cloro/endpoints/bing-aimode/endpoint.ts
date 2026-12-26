import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { relay } from "../../schema/relay.ts";
import { zBingAimodeBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "cloro Bing AI Mode",
        summary:
            "Get Bing AI Mode's answer and cited sources for a prompt, in a chosen country.",
        description:
            "Run a prompt on Bing AI Mode as a real user in a chosen " +
            "country and get the answer as structured JSON: the answer text, " +
            "the pages it cites and the inline citation chips, places, and " +
            "optionally the sponsored products and ads above it. Use it to " +
            "see whether and how Bing's AI search mentions or cites a brand, " +
            "a product or a page. For the classic result page use " +
            "cloro#monitor/bing",
        docsUrl:
            "https://cloro.com/docs/api-reference/endpoint/monitor-bing-aimode",
        categories: ["ai-search", "geo"],
        notes: [
            "Billing: 4 credits per request, plus 1 credit with include.ads, " +
            "plus 2 credits when state is set",
            "Bing refuses some prompts for everyone (elections, adult content, " +
            "medical symptoms and drugs): those answer 422 PROMPT_REFUSED, " +
            "free, and a retry does not help",
        ],
    },
    request: { method: "POST", path: "/monitor/bing/aimode" },
    input: { schema: { body: zBingAimodeBody } },
    // ASYNC RUN, like every cloro assistant: start acknowledges the run, and
    // the first poll makes the one /v1/monitor call with the header relay.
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
                    description: "4 base credits",
                    consumes: { credit: "default", amount: 4 },
                },
                ads: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "ads",
                    description:
                        "sponsored products and text ads (include.ads)",
                    consumes: { credit: "default", amount: 1 },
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
        estimate: ({ data }) => ({
            counts: {
                ...(data.input.body.include?.ads === true ? { ads: 1 } : {}),
                ...(data.input.body.state !== undefined
                    ? { state_targeting: 1 }
                    : {}),
            },
        }),
        evidence: ({ data }) => ({
            counts: {
                ...(data.input.body.include?.ads === true ? { ads: 1 } : {}),
                ...(data.input.body.state !== undefined
                    ? { state_targeting: 1 }
                    : {}),
            },
        }),
    },
});

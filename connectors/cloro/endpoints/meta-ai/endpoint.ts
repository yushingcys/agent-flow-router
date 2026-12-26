import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { relay } from "../../schema/relay.ts";
import { zMetaAiBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "cloro Meta AI",
        summary:
            "Get Meta AI's answer and cited sources for a prompt, in a chosen country.",
        description:
            "Run a prompt on Meta AI (meta.ai, logged out) as a real user " +
            "in a chosen country and get the answer as structured JSON: the " +
            "answer text, the cited sources and citation chips, the pages it " +
            "searched, and places with optional details. Use it to see " +
            "whether and how Meta AI mentions or cites a brand, a product or " +
            "a page",
        docsUrl:
            "https://cloro.com/docs/api-reference/endpoint/monitor-meta-ai",
        categories: ["ai-search", "geo"],
        notes: [
            "Billing: 4 credits per request, plus 2 credits with " +
            "include.placeDetails, plus 2 credits when state is set",
            'Logged out, Meta AI refuses some prompts, most English "best X" ' +
            "ones among them: those answer 422 PROMPT_REFUSED, free, and a " +
            "retry does not help",
        ],
    },
    request: { method: "POST", path: "/monitor/meta-ai" },
    input: { schema: { body: zMetaAiBody } },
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
                place_details: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "place details",
                    description:
                        "details of the places in the answer (include.placeDetails)",
                    consumes: { credit: "default", amount: 2 },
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
                ...(data.input.body.include?.placeDetails === true
                    ? { place_details: 1 }
                    : {}),
                ...(data.input.body.state !== undefined
                    ? { state_targeting: 1 }
                    : {}),
            },
        }),
        evidence: ({ data }) => ({
            counts: {
                ...(data.input.body.include?.placeDetails === true
                    ? { place_details: 1 }
                    : {}),
                ...(data.input.body.state !== undefined
                    ? { state_targeting: 1 }
                    : {}),
            },
        }),
    },
});

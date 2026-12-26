import { defineEndpoint, UsageModelKind } from "@shared/core";
import { z } from "zod";
import { zAimodeBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "cloro Google AI Mode",
        summary:
            "Get Google AI Mode's answer, cited sources and products for a prompt, in a chosen country.",
        description: "Run a prompt on Google AI Mode as a real user in a " +
            "chosen country, city or device, and get the answer as " +
            "structured JSON: the answer text, the cited sources, shopping " +
            "cards and inline products (send a card's productResultToken to " +
            "cloro#monitor/google/product for its merchant offers). Use it to see whether and how " +
            "Google's AI search mentions or cites a brand, a product or a " +
            "page. For the AI Overview on the classic SERP use " +
            "cloro#monitor/google.",
        docsUrl: "https://cloro.dev/docs/api-reference/endpoint/monitor-aimode",
        categories: ["ai-search", "geo"],
        notes: [
            "Billing: 4 credits per request.",
        ],
    },
    request: { method: "POST", path: "/monitor/aimode" },
    input: {
        schema: {
            // cloro requires country or gl. A union survives compilation
            // as anyOf (one required key per arm); a .refine would not.
            body: z.union([
                zAimodeBody.required({ country: true }),
                zAimodeBody.required({ gl: true }),
            ]),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 4 },
        },
    },
});

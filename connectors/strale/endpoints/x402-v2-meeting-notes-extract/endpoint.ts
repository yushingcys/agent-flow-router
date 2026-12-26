import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `meeting-notes-extract`, EUR 0.20. */
export default defineEndpoint({
    meta: {
        displayName: "Meeting Notes Extraction",
        summary:
            "Turn a meeting transcript into notes: summary, decisions, action items with owners, key points and follow-ups.",
        description:
            "Turn a meeting transcript into notes: summary, decisions, action items with owners, key points and follow-ups. Source: Claude API (meeting notes extraction and action items).",
        categories: ["text-processing"],
    },
    endpoint: "/x402/v2/meeting-notes-extract",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "meeting-notes-extract",
                inputs: data.input.body ?? {},
                max_price_cents: 20,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.2 },
        },
    },
});

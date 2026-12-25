import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `json-repair`, EUR 0.05 (free with a key). */
export default defineEndpoint({
    meta: {
        displayName: "JSON Repair",
        summary:
            "Fix broken JSON: trailing commas, single quotes, unquoted keys, comments, truncation and stray Markdown. Returns valid JSON.",
        description:
            "Fix broken JSON: trailing commas, single quotes, unquoted keys, comments, truncation and stray Markdown. Returns valid JSON. Source: Algorithmic (syntax correction, no external data).",
        categories: ["data-processing"],
    },
    endpoint: "/x402/v2/json-repair",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "json-repair",
                inputs: data.input.body ?? {},
                max_price_cents: 5,
                timeout_seconds: 60,
            },
        }),
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});

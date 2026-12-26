import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `http-to-curl`, EUR 0.02. */
export default defineEndpoint({
    meta: {
        displayName: "HTTP to cURL",
        summary:
            "Turn HTTP request details into a curl command, with the same request as fetch and axios code. Handles auth, headers and body.",
        description:
            "Turn HTTP request details into a curl command, with the same request as fetch and axios code. Handles auth, headers and body. Source: Algorithmic (HTTP request to cURL conversion, no external data).",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/http-to-curl",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "http-to-curl",
                inputs: data.input.body ?? {},
                max_price_cents: 2,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});

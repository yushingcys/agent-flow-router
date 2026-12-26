import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `url-health-check`, EUR 0.03. */
export default defineEndpoint({
    meta: {
        displayName: "URL Health Check",
        summary:
            "Check whether a URL is alive: status code, response time, redirects, SSL validity, content type and server.",
        description:
            "Check whether a URL is alive: status code, response time, redirects, SSL validity, content type and server. Source: HTTP fetch (status code, response time, header analysis).",
        categories: ["domain-intelligence"],
    },
    endpoint: "/x402/v2/url-health-check",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "url-health-check",
                inputs: data.input.body ?? {},
                max_price_cents: 3,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.03 },
        },
    },
});

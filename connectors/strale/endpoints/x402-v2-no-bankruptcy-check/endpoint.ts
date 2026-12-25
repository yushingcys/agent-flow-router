import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `no-bankruptcy-check`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Norwegian Bankruptcy Check",
        summary:
            "Read Norwegian registry bankruptcy and dissolution flags, available dates and registry annotations for a company.",
        description:
            "Read Norwegian registry bankruptcy and dissolution flags, available dates and registry annotations for a company. Source: Brønnøysundregistrene Enhetsregisteret.",
        categories: ["compliance"],
    },
    endpoint: "/x402/v2/no-bankruptcy-check",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "no-bankruptcy-check",
                inputs: data.input.body ?? {},
                max_price_cents: 5,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.05 },
        },
    },
});

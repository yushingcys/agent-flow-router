import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `license-compatibility-check`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Licence Compatibility Check",
        summary:
            "Check whether software licences are compatible for a given use.",
        description:
            "Check whether software licences are compatible for a given use. Source: SPDX License List.",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/license-compatibility-check",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "license-compatibility-check",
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

import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `port-check`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Port Check",
        summary:
            "Check whether TCP ports are open on a host. Scans up to 20 ports with a set timeout and returns each port's status and latency.",
        description:
            "Check whether TCP ports are open on a host. Scans up to 20 ports with a set timeout and returns each port's status and latency. Source: TCP connection probe (Node.js net.Socket).",
        categories: ["domain-intelligence"],
    },
    endpoint: "/x402/v2/port-check",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "port-check",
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

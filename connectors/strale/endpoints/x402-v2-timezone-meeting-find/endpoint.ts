import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `timezone-meeting-find`, EUR 0.03. */
export default defineEndpoint({
    meta: {
        displayName: "Meeting Time Finder",
        summary:
            "Find the fairest meeting times across time zones, ranked, with each participant's local time.",
        description:
            "Find the fairest meeting times across time zones, ranked, with each participant's local time. Source: Algorithmic (timezone intersection calculation, IANA tz database).",
        categories: ["reference-data"],
    },
    endpoint: "/x402/v2/timezone-meeting-find",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "timezone-meeting-find",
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

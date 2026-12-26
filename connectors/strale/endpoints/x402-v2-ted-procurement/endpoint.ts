import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `ted-procurement`, EUR 0.50. */
export default defineEndpoint({
    meta: {
        displayName: "EU Tender Search",
        summary:
            "Search EU public tenders on TED by keyword, country and CPV code: title, contracting authority, value, deadline and link.",
        description:
            "Search EU public tenders on TED by keyword, country and CPV code: title, contracting authority, value, deadline and link. Source: TED (Tenders Electronic Daily, European Commission).",
        categories: ["government-data"],
    },
    endpoint: "/x402/v2/ted-procurement",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "ted-procurement",
                inputs: data.input.body ?? {},
                max_price_cents: 50,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.5 },
        },
    },
});

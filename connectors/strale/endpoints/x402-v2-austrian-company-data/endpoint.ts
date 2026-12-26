import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `austrian-company-data`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Austrian Company Data",
        summary:
            "Look up an Austrian company in the official Firmenbuch by register number or name: core company data, current officers and registered facts.",
        description:
            "Look up an Austrian company in the official Firmenbuch by register number or name: core company data, current officers and registered facts. Source: Firmenbuch (Republik Österreich, BMJ) via JustizOnline IWG/HVD API.",
        categories: ["company-enrichment"],
        notes: [
            "Provide at least one of: `registration_number`, `company_name`.",
        ],
    },
    endpoint: "/x402/v2/austrian-company-data",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "austrian-company-data",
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

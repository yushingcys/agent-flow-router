import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `finnish-company-data`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Finnish Company Data",
        summary:
            "Look up a Finnish company at the Finnish Patent and Registration Office (PRH) by business ID or name.",
        description:
            "Look up a Finnish company at the Finnish Patent and Registration Office (PRH) by business ID or name. Source: PRH / Finnish Patent and Registration Office.",
        categories: ["company-enrichment"],
        notes: [
            "Provide at least one of: `business_id`, `org_number`, `company_name`, `name`, `query`, `task`.",
        ],
    },
    endpoint: "/x402/v2/finnish-company-data",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "finnish-company-data",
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

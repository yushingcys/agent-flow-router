import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `norwegian-company-data`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Norwegian Company Data",
        summary:
            "Look up a Norwegian company in the Brønnøysund Register Centre by its 9-digit organisation number or name.",
        description:
            "Look up a Norwegian company in the Brønnøysund Register Centre by its 9-digit organisation number or name. Source: Brønnøysund Register Centre (Norway).",
        categories: ["company-enrichment"],
        notes: [
            "Provide at least one of: `org_number`, `company_number`, `company_name`, `name`, `query`, `task`.",
        ],
    },
    endpoint: "/x402/v2/norwegian-company-data",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "norwegian-company-data",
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

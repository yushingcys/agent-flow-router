import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `slovak-company-data`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Slovak Company Data",
        summary:
            "Look up a Slovak company in RPO, including name, address, legal form, registration details and representatives where available.",
        description:
            "Look up a Slovak company in RPO, including name, address, legal form, registration details and representatives where available. Source: Register právnických osôb (ŠÚ SR / Statistical Office of the Slovak Republic), CC-BY 4.0.",
        categories: ["company-enrichment"],
    },
    endpoint: "/x402/v2/slovak-company-data",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "slovak-company-data",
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

import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `places-search`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Places Search",
        summary:
            "Find businesses and places near a point from Overture Maps open places data, with category, address, coordinates and licence per result.",
        description:
            "Find businesses and places near a point from Overture Maps open places data, with category, address, coordinates and licence per result. Source: Overture Maps Foundation places theme (GeoParquet release on AWS Open Data).",
        categories: ["maps"],
    },
    endpoint: "/x402/v2/places-search",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "places-search",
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

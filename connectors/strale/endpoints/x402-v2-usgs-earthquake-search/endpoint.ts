import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `usgs-earthquake-search`, EUR 0.02. */
export default defineEndpoint({
    meta: {
        displayName: "Earthquake Search",
        summary:
            "Search the USGS earthquake catalogue by magnitude, dates and distance from a place: magnitude, location, time, depth, tsunami flag, alert level and event page.",
        description:
            "Search the USGS earthquake catalogue by magnitude, dates and distance from a place: magnitude, location, time, depth, tsunami flag, alert level and event page. Source: USGS Earthquake Hazards Program (FDSN event web service).",
        categories: ["government-data"],
    },
    endpoint: "/x402/v2/usgs-earthquake-search",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "usgs-earthquake-search",
                inputs: data.input.body ?? {},
                max_price_cents: 2,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});

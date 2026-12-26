import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /v1/audience/trend */
export default defineEndpoint({
    meta: {
        displayName: "Chart Traveler Type Demand",
        summary: "Get the demand trend line of each traveler type for a " +
            "destination.",
        description:
            "One search-volume series each for solo, couple, family and group " +
            "travelers.",
        categories: ["flights"],
        notes: [
            "Send departure_date_from and departure_date_to together, or " +
            "neither.",
        ],
    },
    request: { method: "GET", path: "/audience/trend" },
    input: { schema: { queryParams: zQueryParams } },
});

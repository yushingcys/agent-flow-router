import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /v1/trend */
export default defineEndpoint({
    meta: {
        displayName: "Chart Route Demand",
        summary:
            "Get flight-search volume over time for origin and destination " +
            "pairs.",
        description:
            "One series per origin and destination pair, for example one origin " +
            "against several destinations.",
        categories: ["flights"],
        notes: [
            "Only one side can hold more than one entry: several origins or " +
            "several destinations.",
            "Send departure_date_from and departure_date_to together, or " +
            "neither.",
        ],
    },
    request: { method: "GET", path: "/trend" },
    input: { schema: { queryParams: zQueryParams } },
});

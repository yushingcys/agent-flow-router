import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /v1/destination/trend */
export default defineEndpoint({
    meta: {
        displayName: "Chart Rising Destinations",
        summary:
            "Find the destinations growing fastest in demand from an origin, " +
            "with trend lines.",
        description: "The top destinations by growth inside the window and a " +
            "search-volume series for each.",
        categories: ["flights"],
        notes: [
            "Send departure_date_from and departure_date_to together, or " +
            "neither.",
        ],
    },
    request: { method: "GET", path: "/destination/trend" },
    input: { schema: { queryParams: zQueryParams } },
});

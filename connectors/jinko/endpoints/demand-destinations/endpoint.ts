import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /v1/destination */
export default defineEndpoint({
    meta: {
        displayName: "Rank Destinations by Demand",
        summary:
            "Rank the destinations travelers from an origin are searching for " +
            "right now.",
        description:
            "Share of flight searches per destination over the last days, by " +
            "country or city, for all travelers or one traveler type.",
        categories: ["flights"],
        notes: [
            "Send departure_date_from and departure_date_to together, or " +
            "neither.",
        ],
    },
    request: { method: "GET", path: "/destination" },
    input: { schema: { queryParams: zQueryParams } },
});

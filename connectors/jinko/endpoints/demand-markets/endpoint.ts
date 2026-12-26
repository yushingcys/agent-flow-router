import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /v1/market */
export default defineEndpoint({
    meta: {
        displayName: "Rank Origin Markets",
        summary:
            "Rank the origin markets whose travelers are searching for a " +
            "destination now.",
        description:
            "Where demand for a destination comes from, by country or city.",
        categories: ["flights"],
        notes: [
            "Send departure_date_from and departure_date_to together, or " +
            "neither.",
        ],
    },
    request: { method: "GET", path: "/market" },
    input: { schema: { queryParams: zQueryParams } },
});

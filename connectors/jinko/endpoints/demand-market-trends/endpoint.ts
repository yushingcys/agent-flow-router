import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /v1/market/trend */
export default defineEndpoint({
    meta: {
        displayName: "Chart Rising Markets",
        summary:
            "Find the origin markets growing fastest for a destination, with " +
            "trend lines.",
        description:
            "The top source markets by growth inside the window and a " +
            "search-volume series for each.",
        categories: ["flights"],
        notes: [
            "Send departure_date_from and departure_date_to together, or " +
            "neither.",
        ],
    },
    request: { method: "GET", path: "/market/trend" },
    input: { schema: { queryParams: zQueryParams } },
});

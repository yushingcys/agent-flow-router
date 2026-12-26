import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /v1/audience */
export default defineEndpoint({
    meta: {
        displayName: "Rank Traveler Types",
        summary:
            "Split travel demand for a destination into solo, couple, family " +
            "and group.",
        description: "Which kind of traveler is searching for a destination.",
        categories: ["flights"],
        notes: [
            "Send departure_date_from and departure_date_to together, or " +
            "neither.",
        ],
    },
    request: { method: "GET", path: "/audience" },
    input: { schema: { queryParams: zQueryParams } },
});

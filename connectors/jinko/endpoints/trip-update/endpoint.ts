import { defineEndpoint } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/trip */
export default defineEndpoint({
    meta: {
        displayName: "Edit Trip",
        summary:
            "Add or remove items on one of your trips, or set its travelers " +
            "and contact.",
        description:
            "Travelers and contact are replaced as a whole, so send the full " +
            "list each time. An item change makes an earlier checkout " +
            "unpayable: check out again.",
        categories: ["flights", "hotels", "car-rentals"],
    },
    endpoint: "/trip/update",
    request: { method: "POST", path: "/trip" },
    input: { schema: { body: zBody } },
    resources: { uses: [{ id: "jinko/trip", key: "$.body.trip_id" }] },
});

import { defineEndpoint } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/price_monitoring */
export default defineEndpoint({
    meta: {
        displayName: "Check a Fare Again",
        summary:
            "Get the current cheapest cached fare for one route and date pair.",
        description:
            "A single price snapshot to poll on a schedule. Jinko keeps no " +
            "monitor and sends no alert.",
        categories: ["flights"],
        notes: [
            "Cached fares for one adult: confirm price and seats with " +
            "jinko#flight_search before quoting them.",
        ],
    },
    request: { method: "POST", path: "/price_monitoring" },
    input: { schema: { body: zBody } },
});

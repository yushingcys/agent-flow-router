import { defineEndpoint } from "@shared/core";
import { zPathParams } from "./schema/inputs.ts";

/** GET /v1/trip/{trip_id}/ancillaries */
export default defineEndpoint({
    meta: {
        displayName: "List Flight Extras",
        summary:
            "List the bags, seats, meals and assistance a trip's flights offer.",
        description:
            "Extras with prices for a trip that is not paid yet. Choose with " +
            "jinko#select_ancillaries.",
        categories: ["flights"],
        notes: [
            "`status` pricing means the list is not ready: call again after " +
            "`retry_after_seconds`.",
        ],
    },
    request: { method: "GET", path: "/trip/{trip_id}/ancillaries" },
    input: { schema: { pathParams: zPathParams } },
    resources: { reads: [{ id: "jinko/trip", key: "$.pathParams.trip_id" }] },
    timeouts: { requestMs: 70_000, runMs: 75_000 },
});

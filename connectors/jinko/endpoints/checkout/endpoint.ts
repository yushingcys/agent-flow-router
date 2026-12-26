import { defineEndpoint } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/checkout */
export default defineEndpoint({
    meta: {
        displayName: "Create Payment Link",
        summary:
            "BOOKING STEP. Price your trip and get the link where the traveler " +
            "pays for it.",
        description:
            "Confirms the live price of every item and returns `checkout_url`, " +
            "a page Jinko hosts. Nothing is booked or charged by this call: the " +
            "booking starts when the traveler pays there. Show " +
            "`total_amount_money` and get approval before sending the link.",
        categories: ["flights", "hotels", "car-rentals"],
        notes: [
            "The trip total is charged separately to the traveler, on Jinko's " +
            "payment page with their own card. It is never part of the price of " +
            "this call.",
            "A paid booking is real travel and may not be refundable. Read the " +
            "cancellation terms to the traveler first.",
            "`status` partial means an item could not be priced and there is no " +
            "link: replace it and check out again. A trip that holds only free " +
            "requests has nothing to pay and is submitted at once.",
            "The price is not held: the link and quote stop working at " +
            "`checkout_url_expires_at` and `expires_at`.",
        ],
    },
    request: { method: "POST", path: "/checkout" },
    input: { schema: { body: zBody } },
    resources: { uses: [{ id: "jinko/trip", key: "$.body.trip_id" }] },
    timeouts: { requestMs: 75_000, runMs: 80_000 },
});

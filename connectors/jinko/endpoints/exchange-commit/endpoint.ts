import { defineEndpoint, type Json, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/exchange_commit */
export default defineEndpoint({
    meta: {
        displayName: "Change Flight",
        summary:
            "CHANGES A BOOKING. Change a booked flight to the replacement that " +
            "was priced.",
        description: "With nothing to pay the change starts at once. With " +
            "payment_outcome ADD_COLLECT it returns `checkout_url`, where the " +
            "traveler pays the difference, and the ticket changes only after " +
            "that. Follow it with jinko#exchange_status.",
        categories: ["flights"],
        notes: [
            "Get the traveler's clear yes to the quoted figures first: this " +
            "cannot be undone.",
            "Any amount due is charged separately to the traveler on Jinko's " +
            "payment page, never in the price of this call.",
            "`status` requires_payment means the airline takes the card itself, " +
            "which is not possible here: the ticket is not changed.",
        ],
    },
    request: { method: "POST", path: "/exchange_commit" },
    input: { schema: { body: zBody } },
    resources: { uses: [{ id: "jinko/trip", key: "$.body.trip_id" }] },
    lifecycle: {
        /** The customer names a trip they own. Its booking reference and
         *  lead traveler come from Jinko, never from the caller, so no
         *  input can reach another customer's booking. */
        start: async ({ data, utils }) => {
            const $ = utils.json;
            const { trip_id, ...rest } = data.input.body!;
            const trip = await utils.http({
                method: "GET",
                path: "/v1/trip/" + encodeURIComponent(trip_id),
            });
            if (trip.status < 200 || trip.status >= 300) {
                return {
                    kind: "COMPLETED",
                    httpStatus: trip.status,
                    output: trip.body,
                };
            }
            const bookingRef = $.optionalStr(trip.body, "$.booking_ref");
            if (bookingRef === undefined) {
                return {
                    kind: "COMPLETED",
                    httpStatus: 409,
                    providerHttpStatus: trip.status,
                    output: {
                        error: {
                            code: "NOT_BOOKED",
                            message: "This trip has no booking yet. The " +
                                "traveler pays at the checkout link first.",
                        },
                    } as Json,
                };
            }
            const lastName = $.optionalStr(
                trip.body,
                "$.travelers[0].last_name",
            );
            const res = await utils.http({
                method: "POST",
                url: data.request.url,
                body: {
                    ...rest,
                    booking_ref: bookingRef,
                    ...(lastName !== undefined && lastName !== ""
                        ? { last_name: lastName }
                        : {}),
                } as Json,
            });
            return {
                kind: "COMPLETED",
                httpStatus: res.status,
                output: res.body,
            };
        },
    },
    usage: {
        /** Two upstream calls: the trip read, then the operation. */
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "trip read and booking call",
            consumes: { credit: "default", amount: 2 },
        },
    },
    timeouts: { requestMs: 70_000, runMs: 100_000 },
});

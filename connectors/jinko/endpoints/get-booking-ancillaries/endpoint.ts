import { defineEndpoint, type Json, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/get_booking_ancillaries */
export default defineEndpoint({
    meta: {
        displayName: "List Extras for a Booking",
        summary:
            "List the seats, bags and requests that can be added to a ticketed " +
            "flight.",
        description:
            "Put an offer's `trip_item_token` and `traveler_ref` in a new trip " +
            "with jinko#trip, then check out. Meals and assistance requests are " +
            "free and need their own trip.",
        categories: ["flights"],
    },
    request: { method: "POST", path: "/get_booking_ancillaries" },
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

import { defineEndpoint, type Json, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/exchange_price */
export default defineEndpoint({
    meta: {
        displayName: "Price Flight Change",
        summary:
            "Price a flight change: fare difference, airline fee and total due.",
        description:
            "The binding figures for one replacement offer. Nothing is changed.",
        categories: ["flights"],
        notes: [
            "A cheaper new ticket pays nothing back: " +
            "`customer_amounts.non_refundable_difference` is what the traveler " +
            "gives up.",
        ],
    },
    request: { method: "POST", path: "/exchange_price" },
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

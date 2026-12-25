import { defineEndpoint, UsageModelKind } from "@shared/core";

/** Your trips, served from the ownership window. Jinko has no trip list,
 *  and one account holds every customer's trips. */
export default defineEndpoint({
    meta: {
        displayName: "List Your Trips",
        summary: "List the trips you created, so you can find a lost trip id.",
        description: "Returns ids only: read one with jinko#trip/{trip_id}.",
        categories: ["flights", "hotels", "car-rentals"],
    },
    endpoint: "/trips",
    request: { method: "GET", path: "/trip" },
    resources: { reads: [{ id: "jinko/trip" }] },
    usage: { model: { kind: UsageModelKind.FREE } },
    lifecycle: {
        start: async ({ utils }) => {
            const rows = await utils.resources.owned({
                resource: "jinko/trip",
            });
            return {
                kind: "COMPLETED",
                httpStatus: 200,
                output: {
                    count: rows.length,
                    trips: rows.map((row) => ({ trip_id: row.externalId })),
                },
            };
        },
    },
});

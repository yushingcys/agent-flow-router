import { z } from "zod";
import { defineResource, resourceUsage } from "@shared/core";

/**
 * jinko/trip - a trip and, once it is paid, the booking it became. The
 * externalId is Jinko's `trip_id`, a sequential number: without the
 * ownership gate anyone on the shared account could read, pay or cancel a
 * neighbor's trip. The booking reference is read live from the trip, so
 * the snapshot stores nothing (no names, no documents).
 */
export default defineResource({
    slug: "trip",
    meta: {
        displayName: "Trip",
        summary: "A trip you are building or have booked.",
        description: "Holds the flights, hotels and rental cars that are " +
            "paid together, and the booking they become. Free to keep.",
        docsUrl: "https://docs.gojinko.com/guides/trips-and-checkout",
    },
    data: z.strictObject({}),
    usage: resourceUsage.free(),
    lifecycle: {
        /** Gone only when it can never matter again: unknown upstream, or
         *  expired or replaced without ever being booked. */
        verify: async ({ data, utils }) => {
            const res = await utils.http({
                method: "GET",
                path: "/v1/trip/" +
                    encodeURIComponent(data.resource.externalId),
            });
            if (res.status === 404) {
                return { active: false, inactiveReason: "http_404" };
            }
            if (res.status < 200 || res.status >= 300) {
                throw new Error(
                    "jinko trip verify failed with HTTP " + res.status,
                );
            }
            const status = utils.json.optionalStr(res.body, "$.status");
            const booked = utils.json.optionalStr(res.body, "$.booking_ref");
            return booked === undefined &&
                    (status === "expired" || status === "cancelled")
                ? { active: false, inactiveReason: status }
                : { active: true };
        },
        /** NEVER touches Jinko: a paid trip is someone's real journey, and
         *  an unpaid one expires by itself. Cancelling is only ever the
         *  customer's own commit call. */
        // deno-lint-ignore require-await
        release: async () => ({ released: true }),
    },
});

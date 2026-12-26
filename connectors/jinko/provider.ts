import { defineProvider, presets, UsageModelKind } from "@shared/core";

/**
 * Jinko (gojinko.com) - flight, hotel and rental car search and booking.
 * JSON over `https://api.gojinko.com/v1`, auth `X-API-Key: jnk_t_...`
 * (docs.gojinko.com/api-reference/public-api.yaml 0.166, read 2026-12-25).
 *
 * WHO PAYS: no endpoint here can spend the account's money on travel. A
 * trip is paid only by the traveler, with their own card, on the page
 * Jinko hosts (`checkout_url`). Paying through the API (Shared Payment
 * Tokens, cards) is left out on purpose, and its parameters are stripped
 * from checkout answers.
 *
 * WHO OWNS: one Jinko account serves every customer and its trip ids are
 * sequential, so a trip is an OWNED RESOURCE and every trip and booking
 * endpoint is gated on it. Booking endpoints take the trip id only: the
 * booking reference is read from the owned trip.
 *
 * RATE CARD: every call draws on prepaid US dollar credit at a price per
 * endpoint that Jinko shows only on its billing page after sign-in
 * (docs.gojinko.com/concepts/rate-limits), so the pool counts calls.
 * Endpoints that read the trip first count two. Separately, flight
 * bookings carry a fee of 1% of the booking value, billed to the account
 * monthly (gojinko.com/pricing). It arises when the traveler pays, not in
 * any run here, so no run reports it: recover it with the tenant's flight
 * service fee, which is part of the total the traveler sees.
 *
 * Left out: natural-language search and best price guarantee (enabled per
 * account by Jinko), webhooks (tenant keys cannot manage them), and
 * endpoints the vendor deprecated.
 */
export default defineProvider({
    name: "jinko",
    meta: {
        displayName: "Jinko",
        summary: "Search and book flights, hotels and rental cars.",
        description: "Find cheap dates and destinations, price flights " +
            "live, search hotels with room rates and reviews, and rental " +
            "cars. Put the chosen offers in one trip and send the traveler " +
            "a payment link. After booking, read, change, refund or cancel " +
            "it. Also ranks travel demand by origin, destination and " +
            "traveler type.",
        homepageUrl: "https://gojinko.com",
        docsUrl: "https://docs.gojinko.com",
        categories: ["flights", "hotels", "car-rentals"],
        notes: [
            "To book: search, jinko#trip with the offer's " +
            "`trip_item_token`, jinko#checkout, then the traveler pays at " +
            "`checkout_url`. Follow it with jinko#trip/{trip_id}.",
            "Trips and bookings belong to the workspace that created them. " +
            "Any other id answers 404.",
        ],
    },
    auth: { inject: presets.auth.header("X-API-Key") },
    request: { baseUrl: "https://api.gojinko.com/v1" },
    timeouts: { requestMs: 40_000, runMs: 50_000 },
    usage: {
        credits: {
            default: {
                label: "Jinko API calls",
                description: "Calls against prepaid US dollar credit. " +
                    "Travel itself is paid by the traveler to Jinko.",
            },
        },
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "API call",
            consumes: { credit: "default", amount: 1 },
        },
    },
    output: {
        /** Payment credentials and account plumbing, never user data. */
        fromResponse: ({ data, utils }) =>
            utils.json.omit(data.output, [
                "accepted_payment_types",
                "agent_spt_params",
                "submit_token",
                "session_id",
                "stripe_refund_id",
            ]),
        /** `{error: {code, message}}`, sometimes with a sibling `code` and
         *  the data to recover with (`retry_quote_id`, `current`). */
        fromError: ({ data, utils }) => {
            const message = utils.json.optionalGet(
                data.output,
                "$.error.message",
            );
            const code = utils.json.optionalGet(data.output, "$.code") ??
                utils.json.optionalGet(data.output, "$.error.code");
            return {
                message: typeof message === "string" && message !== ""
                    ? message
                    : "Jinko API error",
                ...(typeof code === "string" ? { error_code: code } : {}),
                raw: data.output,
            };
        },
    },
});

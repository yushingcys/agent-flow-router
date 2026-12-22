import { z } from "zod";

const zHours = z.strictObject({
    earliest: z.number().int().min(0).max(23),
    latest: z.number().int().min(0).max(23),
});

const zDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

/** POST /v1/flights/search body - docs.parallel.ai public-openapi.json
 *  (read 2026-12-22). `origin`/`destination` are nullable on the wire only
 *  for the deprecated plural forms; the docs call them required. */
export const zParallelFlightsBody = z.looseObject({
    origin: z.string().min(3).describe(
        "Departure airport or metro code, e.g. 'SFO' or 'NYC'.",
    ),
    destination: z.string().min(3).describe(
        "Arrival airport or metro code, e.g. 'JFK' or 'LON'.",
    ),
    departure_date: zDate.describe("Outbound date, YYYY-MM-DD."),
    return_date: zDate.describe(
        "Return date, YYYY-MM-DD. Makes the search a round trip, with both " +
            "legs on one airline.",
    ).optional(),
    adults: z.number().int().min(1).max(9).describe(
        "Adult travelers (vendor default 1).",
    ).optional(),
    children: z.number().int().min(0).max(8).optional(),
    infants_in_seat: z.number().int().min(0).max(8).optional(),
    infants_on_lap: z.number().int().min(0).max(8).optional(),
    cabin: z.enum(["economy", "premium_economy", "business", "first"])
        .describe("Cabin class (vendor default 'economy').").optional(),
    max_stops: z.number().int().min(0).max(2).describe(
        "0 for nonstop only.",
    ).optional(),
    max_price: z.number().int().min(1).describe(
        "Highest total for all travelers; for a round trip, both legs.",
    ).optional(),
    currency: z.string().regex(/^[A-Z]{3}$/).describe(
        "ISO 4217 currency of prices (vendor default 'USD').",
    ).optional(),
    max_duration_minutes: z.number().int().min(1).describe(
        "Longest total travel time per direction.",
    ).optional(),
    include_airlines: z.array(z.string()).max(10).describe(
        "Only these airlines, as IATA codes. Not with exclude_airlines.",
    ).optional(),
    exclude_airlines: z.array(z.string()).max(10).describe(
        "Never these airlines, as IATA codes. Not with include_airlines.",
    ).optional(),
    departure_hours: zHours.describe(
        "Allowed local departure hours (0-23), outbound.",
    ).optional(),
    arrival_hours: zHours.describe(
        "Allowed local arrival hours (0-23), outbound.",
    ).optional(),
    return_hours: zHours.describe(
        "Allowed local departure hours for the return. Needs return_date.",
    ).optional(),
    return_arrival_hours: zHours.describe(
        "Allowed local arrival hours for the return. Needs return_date.",
    ).optional(),
    sort: z.enum([
        "best",
        "price",
        "duration",
        "departure_time",
        "arrival_time",
    ]).describe("Result order (vendor default 'best').").optional(),
    advanced_settings: z.looseObject({
        max_results: z.number().int().min(1).max(20).describe(
            "Results to return (vendor default 20). Does not change the price.",
        ).optional(),
    }).describe("Result count.").optional(),
});

import { z } from "zod";
import {
    zCabin,
    zCurrency,
    zDate,
    zIata,
    zPlaceTypes,
    zTimeRange,
} from "../../../schema/common.ts";

/** POST /v1/flight_search */
export const zBody = z.strictObject({
    origin: zIata.describe("Departure city or airport code.").optional(),
    destination: zIata.describe("Arrival city or airport code.").optional(),
    ...zPlaceTypes,
    departure_date: zDate.describe(
        "Departure date, YYYY-MM-DD, up to 380 days ahead.",
    ).optional(),
    return_date: zDate.describe(
        "Return date, YYYY-MM-DD. Makes it a round trip.",
    ).optional(),
    offer_token: z.string().min(1).describe(
        "Re-price this offer instead of searching. Only passengers and " +
            "currency can go with it.",
    ).optional(),
    adults: z.number().int().min(1).max(9).describe(
        "Adults, 12 or older (default 1). At most 9 adults and children " +
            "together.",
    ).optional(),
    children: z.number().int().min(0).max(8).describe("Children, 2 to 11.")
        .optional(),
    infants: z.number().int().min(0).describe(
        "Infants under 2 on an adult's lap.",
    ).optional(),
    cabin_class: zCabin.describe(
        "Only this cabin (default economy, unfiltered).",
    ).optional(),
    max_stops: z.number().int().min(0).max(2).describe(
        "Most stops per leg. 0 means non-stop.",
    ).optional(),
    max_total: z.number().positive().describe(
        "Highest total for all passengers, in currency.",
    ).optional(),
    currency: zCurrency.describe("Price currency (default USD).").optional(),
    include_carriers: z.array(z.string().regex(/^[A-Za-z0-9]{2}$/)).min(1)
        .describe("Only these airlines, as 2-character IATA codes.").optional(),
    exclude_carriers: z.array(z.string().regex(/^[A-Za-z0-9]{2}$/)).min(1)
        .describe("Never these airlines.").optional(),
    departure_time_range: zTimeRange.describe("Outbound departure time.")
        .optional(),
    arrival_time_range: zTimeRange.describe("Outbound arrival time.")
        .optional(),
    return_departure_time_range: zTimeRange.describe("Return departure time.")
        .optional(),
    return_arrival_time_range: zTimeRange.describe("Return arrival time.")
        .optional(),
    connection_time_min_minutes: z.number().int().min(0).describe(
        "Shortest layover.",
    ).optional(),
    connection_time_max_minutes: z.number().int().min(0).describe(
        "Longest layover.",
    ).optional(),
    max_total_duration_minutes: z.number().int().min(1).describe(
        "Longest door-to-door time per leg.",
    ).optional(),
    refundable_only: z.boolean().describe(
        "Only fares that can be cancelled. Drops fares with unknown rules.",
    ).optional(),
    changeable_only: z.boolean().describe(
        "Only fares that can be changed. Drops fares with unknown rules.",
    ).optional(),
    checked_bag_included: z.boolean().describe(
        "Only fares with a checked bag on every segment.",
    ).optional(),
    single_carrier_only: z.boolean().describe(
        "Only itineraries sold by one airline end to end.",
    ).optional(),
    via_airports: z.array(z.string().regex(/^[A-Za-z]{3}$/)).min(1).describe(
        "Connect only at these airports.",
    ).optional(),
    exclude_via_airports: z.array(z.string().regex(/^[A-Za-z]{3}$/)).min(1)
        .describe("Never connect at these airports.").optional(),
    aircraft_types: z.array(z.string().regex(/^[A-Za-z0-9]{3}$/)).min(1)
        .describe("Only these IATA aircraft codes, on every segment.")
        .optional(),
    origin_alternate_airports: z.array(z.string().regex(/^[A-Za-z]{3}$/)).min(1)
        .describe("More departure airports to search.").optional(),
    destination_alternate_airports: z.array(z.string().regex(/^[A-Za-z]{3}$/))
        .min(1).describe("More arrival airports to search.").optional(),
    nearby_airports: z.boolean().describe("Also search airports nearby.")
        .optional(),
    same_connection_airport_only: z.boolean().describe(
        "Never change airports during a connection.",
    ).optional(),
    same_origin_airport_only: z.boolean().describe(
        "Round trip must end at the airport it started from.",
    ).optional(),
    same_turnaround_airport_only: z.boolean().describe(
        "Return must leave from the airport the outbound reached.",
    ).optional(),
    multi_fare: z.boolean().describe(
        "false returns one fare per itinerary instead of the fare ladder " +
            "(default true).",
    ).optional(),
    limit: z.number().int().min(1).max(300).describe(
        "Flights to return, up to 300 (default about 100).",
    ).optional(),
    max_wait_seconds: z.number().int().min(5).max(55).describe(
        "Stop waiting for airlines after this many seconds.",
    ).optional(),
});

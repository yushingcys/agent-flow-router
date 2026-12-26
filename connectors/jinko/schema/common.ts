import { z } from "zod";

/** Fragments shared by several Jinko endpoints -
 *  docs.gojinko.com/api-reference/public-api.yaml (0.166, read
 *  2026-12-25). Deprecated inputs are left out. */
export const zIata = z.string().regex(/^[A-Za-z]{3}$/);
export const zDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
export const zCurrency = z.string().regex(/^[A-Z]{3}$/);
export const zTripType = z.enum(["oneway", "roundtrip"]);
export const zTravelerType = z.enum(["adult", "child", "infant"]);
export const zCabin = z.enum([
    "economy",
    "premium_economy",
    "business",
    "first",
]);

export const zDateTime = z.string().regex(
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/,
).describe("Local time at the branch, like 2027-06-15T10:00:00.");

const zTime = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);
export const zTimeRange = z.strictObject({
    earliest: zTime.describe("At or after, HH:MM.").optional(),
    latest: zTime.describe("At or before, HH:MM.").optional(),
});

const zDateRange = z.strictObject({ start: zDate, end: zDate });

export const zPlaceTypes = {
    origin_type: z.enum(["city", "airport"]).describe(
        "Read the origin code as a whole city or as one airport.",
    ).optional(),
    destination_type: z.enum(["city", "airport"]).describe(
        "Read the destination code as a whole city or as one airport.",
    ).optional(),
};

/** Filters every cached-fare endpoint takes. */
export const zFareOptions = {
    cabin_class: zCabin.optional(),
    max_total: z.number().positive().describe(
        "Highest fare for one adult, in currency.",
    ).optional(),
    currency: zCurrency.describe("Price currency.").optional(),
    accuracy: z.enum(["standard", "high"]).describe(
        "high keeps only fares at least 95% likely to still hold " +
            "(default standard, 80%).",
    ).optional(),
    include_carriers: z.array(z.string().regex(/^[A-Za-z0-9]{2}$/)).min(1)
        .describe("Only tickets issued by these airlines.").optional(),
    exclude_carriers: z.array(z.string().regex(/^[A-Za-z0-9]{2}$/)).min(1)
        .describe("Never tickets issued by these airlines.").optional(),
};

export const zFareFilters = {
    trip_type: zTripType.describe("One way or round trip."),
    departure_dates: z.array(zDate).min(1).describe(
        "Exact departure dates, YYYY-MM-DD.",
    ).optional(),
    departure_date_ranges: z.array(zDateRange).min(1).describe(
        "Departure date ranges, both ends included.",
    ).optional(),
    return_dates: z.array(zDate).min(1).describe(
        "Exact return dates, YYYY-MM-DD.",
    ).optional(),
    return_date_ranges: z.array(zDateRange).min(1).describe(
        "Return date ranges, both ends included.",
    ).optional(),
    stay_days: z.number().int().min(1).describe("Exact trip length in days.")
        .optional(),
    stay_days_range: z.strictObject({
        min: z.number().int().min(0),
        max: z.number().int().min(0),
    }).describe("Trip length in days.").optional(),
    ...zPlaceTypes,
    ...zFareOptions,
};

export const zLegFilters = {
    max_stops: z.number().int().min(0).max(2).describe(
        "Most stops per leg. 0 means non-stop.",
    ).optional(),
    departure_time_range: zTimeRange.describe("Outbound departure time.")
        .optional(),
    arrival_time_range: zTimeRange.describe("Outbound arrival time.")
        .optional(),
    return_departure_time_range: zTimeRange.describe("Return departure time.")
        .optional(),
    return_arrival_time_range: zTimeRange.describe("Return arrival time.")
        .optional(),
    origin_radius_km: z.number().positive().max(500).describe(
        "Also search airports this close to the origin.",
    ).optional(),
    destination_radius_km: z.number().positive().max(500).describe(
        "Also search airports this close to the destination.",
    ).optional(),
    connection_time_min_minutes: z.number().int().min(0).describe(
        "Shortest layover.",
    ).optional(),
    connection_time_max_minutes: z.number().int().min(0).describe(
        "Longest layover.",
    ).optional(),
};

export const zDemandFilters = {
    departure_date_from: zDate.describe("Travel dates from, YYYY-MM-DD.")
        .optional(),
    departure_date_to: zDate.describe("Travel dates to, YYYY-MM-DD.")
        .optional(),
    traveler_type: z.enum(["Solo", "Couple", "Group", "Family"]).describe(
        "Only this kind of traveler.",
    ).optional(),
    trip_type: zTripType.optional(),
    trip_duration_min: z.number().int().min(0).describe(
        "Shortest round trip, in nights.",
    ).optional(),
    trip_duration_max: z.number().int().min(0).describe(
        "Longest round trip, in nights.",
    ).optional(),
    search_window_min: z.number().int().min(0).describe(
        "Searches made at least this many days before departure.",
    ).optional(),
    search_window_max: z.number().int().min(0).describe(
        "Searches made at most this many days before departure.",
    ).optional(),
};

export const zTrendWindow = {
    granularity: z.enum(["day", "week", "month"]).describe(
        "Bucket size (default week).",
    ).optional(),
    trend_window: z.number().int().min(2).max(60).describe(
        "Buckets to return (default 12): up to 60 days, 52 weeks or 12 " +
            "months.",
    ).optional(),
};

export const zCarPlace = {
    airport_code: zIata.describe("Airport code.").optional(),
    place: z.string().min(1).describe(
        "City, station, landmark or address, in any language.",
    ).optional(),
    geo: z.strictObject({
        latitude: z.number().min(-90).max(90),
        longitude: z.number().min(-180).max(180),
        range: z.number().int().min(50).describe("Search radius in metres."),
    }).describe("Closest branches to these coordinates.").optional(),
};

export const zLocation = z.strictObject({
    code: zIata,
    type: z.enum(["city", "airport"]),
});

/** The ownership key: only trips this workspace created pass the gate. */
export const zTripId = z.string().min(1).describe(
    "Id of a trip you created, exactly as jinko#trip returned it.",
);

const zName = (what: string) =>
    z.string().min(1).describe(`${what}, as printed on the passport.`);

export const zTravelerFields = {
    upsert_travelers: z.strictObject({
        travelers: z.array(z.strictObject({
            traveler_type: zTravelerType.describe(
                "On flights: adult 12 or older, child 2 to 11, infant under 2.",
            ),
            first_name: zName("Given names").optional(),
            last_name: zName("Family name").optional(),
            date_of_birth: zDate.describe(
                "YYYY-MM-DD. Needed for flights and for children in hotels.",
            ).optional(),
            gender: z.enum(["MALE", "FEMALE"]).describe("Needed for flights.")
                .optional(),
            nationality: z.string().regex(/^[A-Z]{2}$/).optional(),
            passport_number: z.string().min(1).optional(),
            passport_expiry: zDate.optional(),
            passport_country: z.string().regex(/^[A-Z]{2}$/).describe(
                "Country that issued the passport.",
            ).optional(),
            frequent_flyer: z.strictObject({
                airline: z.string().min(2).describe(
                    "Airline that runs the loyalty program.",
                ),
                number: z.string().min(1),
            }).optional(),
            known_traveler_number: z.string().min(1).optional(),
            known_traveler_issuing_country: z.string().regex(/^[A-Z]{2}$/)
                .optional(),
            redress_number: z.string().min(1).optional(),
            redress_issuing_country: z.string().regex(/^[A-Z]{2}$/)
                .optional(),
        })).min(1).describe(
            "Every traveler, lead traveler first. Replaces the whole list.",
        ),
        contact: z.strictObject({
            email: z.email().describe("Where booking emails go."),
            phone: z.string().min(1).describe(
                "International format, like +12025550147.",
            ),
            title: z.string().min(1).describe(
                "Like mr or ms. Needed for a rental car.",
            ).optional(),
            flight_number: z.string().min(1).describe(
                "Rental car only: the driver's arriving flight, like BA472.",
            ).optional(),
            support_email: z.email().max(254).describe(
                "Address Jinko support should write to instead of email.",
            ).optional(),
        }).optional(),
    }).describe("Travelers and booking contact.").optional(),
    hotel_room_guests: z.record(
        z.string(),
        z.array(z.strictObject({
            occupancy_number: z.number().int().min(1),
            first_name: zName("Given names"),
            last_name: zName("Family name"),
            email: z.email(),
        })).min(1),
    ).describe("Lead guest per hotel room, keyed by the hotel's item_id.")
        .optional(),
};

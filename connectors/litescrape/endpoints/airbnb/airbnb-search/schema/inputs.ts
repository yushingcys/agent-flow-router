import { z } from "zod";

/** GET /airbnb/search query (https://litescrape.com/docs/airbnb-search, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zAirbnbSearchQuery = z.object({
    q: z.string().max(500).describe("Destination, address, or landmark.")
        .optional(),
    map_bounds: z.string().describe("North,east,south,west map coordinates.")
        .optional(),
    airbnb_domain: z.string().describe(
        "Airbnb localization domain. Default 'airbnb.com'.",
    ).optional(),
    currency: z.string().describe("Currency code for returned prices.")
        .optional(),
    check_in_date: z.string().describe("Check-in date in YYYY-MM-DD format.")
        .optional(),
    check_out_date: z.string().describe("Check-out date, later than check-in.")
        .optional(),
    adults: z.number().int().min(0).describe(
        "Number of guests aged 13 or above.",
    ).optional(),
    children: z.number().int().min(0).describe("Number of guests aged 2 to 12.")
        .optional(),
    infants: z.number().int().min(0).describe("Number of guests under 2.")
        .optional(),
    pets: z.number().int().min(0).describe("Number of pets.").optional(),
    room_type: z.enum(["entire_home", "private_room"]).describe(
        "Type of place.",
    ).optional(),
    min_price: z.number().min(0).describe(
        "Minimum total trip price including fees.",
    ).optional(),
    max_price: z.number().min(0).describe(
        "Maximum total trip price including fees.",
    ).optional(),
    bedrooms: z.number().int().min(0).describe("Minimum bedrooms.").optional(),
    beds: z.number().int().min(0).describe("Minimum beds.").optional(),
    bathrooms: z.number().min(0).describe("Minimum bathrooms.").optional(),
    property_types: z.string().describe("Comma-separated property types.")
        .optional(),
    amenities: z.string().describe("Comma-separated required amenities.")
        .optional(),
    accessibility_features: z.string().describe(
        "Comma-separated accessibility features.",
    ).optional(),
    host_languages: z.string().describe("Comma-separated host language codes.")
        .optional(),
    instant_book: z.boolean().describe(
        "Require instant booking. Default false.",
    ).optional(),
    self_check_in: z.boolean().describe("Require self check-in. Default false.")
        .optional(),
    guest_favorite: z.boolean().describe("Only Guest favorites. Default false.")
        .optional(),
    luxe: z.boolean().describe("Only Airbnb Luxe places. Default false.")
        .optional(),
    page: z.number().int().min(1).max(15).describe("Results page. Default 1.")
        .optional(),
}).strict();

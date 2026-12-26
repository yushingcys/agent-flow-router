import { z } from "zod";
import { zCurrency, zDate } from "../../../schema/common.ts";

/** POST /v1/hotel_search */
export const zBody = z.strictObject({
    next_handle: z.string().min(1).describe(
        "Next page of an earlier search. Send it alone.",
    ).optional(),
    checkin: zDate.describe("Arrival date, YYYY-MM-DD.").optional(),
    checkout: zDate.describe("Departure date, YYYY-MM-DD.").optional(),
    city_name: z.string().min(1).describe("City name. Needs country_code.")
        .optional(),
    country_code: z.string().regex(/^[A-Za-z]{2}$/).describe(
        "2-letter country code, like FR.",
    ).optional(),
    query: z.string().min(1).describe("Free-text place.").optional(),
    hotel_name: z.string().min(1).describe("One hotel by name.").optional(),
    hotel_ids: z.array(z.string().min(1)).min(1).describe(
        "Hotels by id from an earlier search.",
    ).optional(),
    latitude: z.number().min(-90).max(90).describe(
        "Centre latitude, with longitude.",
    ).optional(),
    longitude: z.number().min(-180).max(180).describe(
        "Centre longitude, with latitude.",
    ).optional(),
    radius_km: z.number().positive().max(50).describe(
        "Distance around the centre (default 20, max 50).",
    ).optional(),
    occupancies: z.array(
        z.strictObject({
            adults: z.number().int().min(1),
            children_ages: z.array(z.number().int().min(0).max(17)).optional(),
        }),
    ).min(1).describe("One entry per room.").optional(),
    currency: zCurrency.describe("Price currency.").optional(),
    guest_nationality: z.string().regex(/^[A-Za-z]{2}$/).describe(
        "Lead guest's nationality, 2 letters (default US). Can change " +
            "rates.",
    ).optional(),
    timezone: z.string().describe(
        "Traveler's IANA time zone, for a stay that starts tonight.",
    ).optional(),
    min_star_rating: z.number().int().min(1).max(5).describe("Fewest stars.")
        .optional(),
    max_star_rating: z.number().int().min(1).max(5).describe("Most stars.")
        .optional(),
    min_rating: z.number().min(0).max(10).describe(
        "Lowest guest score, 0 to 10.",
    ).optional(),
    min_reviews: z.number().int().min(0).describe("Fewest guest reviews.")
        .optional(),
    min_budget_per_night: z.number().positive().describe(
        "Lowest price per room and night.",
    ).optional(),
    max_budget_per_night: z.number().positive().describe(
        "Highest price per room and night.",
    ).optional(),
    hotel_type_ids: z.array(z.string().regex(/^\d+$/)).min(1).describe(
        "Property type ids, as numbers in text.",
    ).optional(),
    chain_ids: z.array(z.string().min(1)).min(1).describe("Hotel chain ids.")
        .optional(),
    facility_ids: z.array(z.string().regex(/^\d+$/)).min(1).describe(
        "Facility ids, as numbers in text.",
    ).optional(),
    sort_by: z.enum(["recommended", "lowest"]).describe(
        "recommended (default) or cheapest per night first.",
    ).optional(),
    max_results: z.number().int().min(1).max(200).describe(
        "Hotels per page (default 50, max 200).",
    ).optional(),
});

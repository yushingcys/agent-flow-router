import { z } from "zod";
import { zParallelLocation } from "../../../schema/location.ts";

const zDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

/** POST /v1/hotels/search body - docs.parallel.ai public-openapi.json
 *  (read 2026-12-22). */
export const zParallelHotelsBody = z.looseObject({
    location: zParallelLocation.describe(
        "Where to stay: {country_code, near} (a city, neighborhood, " +
            "landmark, address or hotel name) or {latitude, longitude}.",
    ),
    check_in_date: zDate.describe("Check-in date, YYYY-MM-DD, not past."),
    check_out_date: zDate.describe(
        "Check-out date, YYYY-MM-DD, at most 30 nights later.",
    ),
    adults: z.number().int().min(1).max(16).describe(
        "Adult guests (vendor default 2).",
    ).optional(),
    children_ages: z.array(z.number().int().min(0).max(17)).max(8).describe(
        "Age of each child guest.",
    ).optional(),
    rooms: z.number().int().min(1).max(8).describe(
        "Rooms to book (vendor default 1). Each needs an adult.",
    ).optional(),
    property_types: z.array(z.enum(["hotel", "vacation_rental"])).min(1)
        .describe("Vendor default is both.").optional(),
    min_price: z.number().min(0).describe(
        "Lowest nightly price, before taxes and fees.",
    ).optional(),
    max_price: z.number().min(0).describe(
        "Highest nightly price, before taxes and fees.",
    ).optional(),
    min_rating: z.number().min(0).max(5).describe(
        "Lowest guest rating out of 5. Unrated properties are left out.",
    ).optional(),
    hotel_classes: z.array(z.number().int().min(1).max(5)).max(5).describe(
        "Star classes to keep. Unclassed properties are left out.",
    ).optional(),
    free_cancellation: z.boolean().describe(
        "Only offers that state free cancellation.",
    ).optional(),
    sort: z.enum(["relevance", "price", "rating"]).describe(
        "Result order (vendor default 'relevance').",
    ).optional(),
    currency: z.string().regex(/^[A-Za-z]{3}$/).describe(
        "ISO 4217 currency of prices (vendor default 'USD').",
    ).optional(),
    advanced_settings: z.looseObject({
        max_results: z.number().int().min(1).max(40).describe(
            "Results to return (vendor default 20). Does not change the price.",
        ).optional(),
    }).describe("Result count.").optional(),
});

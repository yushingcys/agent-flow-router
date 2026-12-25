import { z } from "zod";

/** Strale `places-search` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    category: z.string().describe(
        'Optional Overture category id, such as "pharmacy", "coffee_shop" or "restaurant"; matches the basic category, the primary taxonomy entry or any level of its hierarchy.',
    ).optional(),
    latitude: z.number().describe(
        "Centre latitude in decimal degrees (-90 to 90). Geocode an address or city first with address-geocode.",
    ),
    limit: z.number().int().describe("Maximum results, 1 to 50. Default 20.")
        .optional(),
    longitude: z.number().describe(
        "Centre longitude in decimal degrees (-180 to 180).",
    ),
    query: z.string().describe(
        'Optional free text matched against place names and categories, such as "pharmacy" or "Espresso House".',
    ).optional(),
    radius_m: z.number().describe(
        "Search radius in metres, 10 to 5000. Default 1000.",
    ).optional(),
});

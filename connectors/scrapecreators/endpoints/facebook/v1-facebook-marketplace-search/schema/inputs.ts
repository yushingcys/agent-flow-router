// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/facebook/marketplace/search inputs. */
export const zQuery = z.object({
    query: z.string().describe(
        "Search keyword. Required unless category_id is provided.",
    ).optional(),
    lat: z.number().describe("Latitude for the search location"),
    lng: z.number().describe("Longitude for the search location"),
    category_id: z.string().describe(
        "Category ID from listing results. Omit query to browse a category below. Allowed IDs for keyword-free browsing: - Antiques: 393860164117441 - Appliances: 678754142233400 - Bicycles: 1658310421102081 - Boats: 712638205822882 - Electronics: 1792291877663080 - Furniture: 1583634935226685 - Garden: 8...",
    ).optional(),
    radius_km: z.number().describe("Search radius in kilometers").optional(),
    min_price: z.number().describe("Minimum listing price").optional(),
    max_price: z.number().describe("Maximum listing price").optional(),
    sort_by: z.enum([
        "suggested",
        "distance_ascend",
        "creation_time_descend",
        "price_ascend",
        "price_descend",
    ]).describe(
        "Facebook Marketplace sort option. creation_time_descend usually orders the first pages newest first, but Facebook can insert newer listings on later cursor pages.",
    ).optional(),
    delivery_method: z.enum(["all", "local_pickup", "shipping"]).describe(
        "Delivery filter",
    ).optional(),
    condition: z.enum(["new", "used_like_new", "used_good", "used_fair"])
        .describe("Condition filter").optional(),
    date_listed: z.enum([
        "all",
        "1",
        "7",
        "30",
        "last_24_hours",
        "last_7_days",
        "last_30_days",
    ]).describe(
        "Facebook Marketplace date filter. Uses the same calendar-day buckets as the UI, so last_24_hours can include listings from the prior calendar day.",
    ).optional(),
    availability: z.enum(["available", "sold", "all"]).describe(
        "Availability filter",
    ).optional(),
    cursor: z.string().describe(
        "Opaque pagination cursor returned from the previous response. Pass it back as-is.",
    ).optional(),
});

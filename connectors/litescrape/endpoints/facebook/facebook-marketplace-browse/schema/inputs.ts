import { z } from "zod";

/** GET /facebook/marketplace-browse query (https://litescrape.com/docs/facebook-marketplace-browse, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zFacebookMarketplaceBrowseQuery = z.object({
    limit: z.number().int().min(1).max(26).describe(
        "Maximum listings per response; fewer may be available. Default 20.",
    ).optional(),
    location: z.string().regex(/^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/).describe(
        "Marketplace city slug or numeric city ID, such as austin or london. Required for keyword search and radius filtering.",
    ).optional(),
    latitude: z.number().min(-90).max(90).describe(
        "Search center latitude, sent with longitude instead of location.",
    ).optional(),
    longitude: z.number().min(-180).max(180).describe(
        "Search center longitude, with latitude, instead of location.",
    ).optional(),
    query: z.string().min(1).max(200).regex(/^\S(?:.*\S)?$/).describe(
        "Listing search keywords. Requires location or coordinates.",
    ).optional(),
    radius_km: z.number().int().min(1).max(500).describe(
        "Search radius in kilometers; requires location. Defaults to 65 km. Shipped or promoted listings can fall outside the radius.",
    ).optional(),
    min_price: z.number().min(0).max(10000000).describe(
        "Minimum listing price in local currency; requires query and location.",
    ).optional(),
    max_price: z.number().min(0).max(10000000).describe(
        "Maximum listing price in local currency, at least min_price; requires query and location.",
    ).optional(),
    sort_by: z.enum([
        "suggested",
        "distance_ascend",
        "price_ascend",
        "price_descend",
        "creation_time_descend",
    ]).describe("Keyword search ordering; requires query and location.")
        .optional(),
    condition: z.enum(["new", "used_like_new", "used_good", "used_fair"])
        .describe(
            "Item condition for keyword search; requires query and location.",
        ).optional(),
    availability: z.enum(["available", "sold", "all"]).describe(
        "Choose available items, confirmed sales or both feeds including pending items. Combined results alternate between the two feeds.",
    ).optional(),
    delivery_method: z.enum(["all", "local_pickup", "shipping"]).describe(
        "Filter keyword results by pickup or shipping. All includes both delivery methods.",
    ).optional(),
    days_since_listed: z.number().int().min(1).max(30).describe(
        "Only listings posted within this many days; requires query and location.",
    ).optional(),
    continuation_token: z.string().min(1).max(32768).regex(
        /^m1\.[A-Za-z0-9_-]+$/,
    ).describe(
        "pagination.continuation_token from the preceding keyword search response. Repeat the same query, location and filters; limit may change. Later pages may fail or be rate limited.",
    ).optional(),
}).strict();

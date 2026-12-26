import { z } from "zod";

/** POST /zillow/search body (https://litescrape.com/docs/zillow-search, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zZillowSearchBody = z.object({
    min_price: z.number().int().min(0).describe(
        "Minimum listing price in US dollars. For rental searches, prices are monthly rent in US dollars.",
    ).optional(),
    max_price: z.number().int().min(0).describe(
        "Maximum listing price in US dollars.",
    ).optional(),
    min_beds: z.number().int().min(0).max(20).describe(
        "Minimum number of bedrooms.",
    ).optional(),
    max_beds: z.number().int().min(0).max(20).describe(
        "Maximum number of bedrooms.",
    ).optional(),
    min_baths: z.number().min(0).max(20).describe(
        "Minimum number of bathrooms.",
    ).optional(),
    min_sqft: z.number().int().min(0).describe(
        "Minimum interior area in square feet.",
    ).optional(),
    max_sqft: z.number().int().min(0).describe(
        "Maximum interior area in square feet.",
    ).optional(),
    q: z.string().min(1).max(200).describe(
        "City, ZIP code, neighborhood or address to search. Supply exactly one of q, map_bounds, or polygon.",
    ).optional(),
    polygon: z.string().max(8192).describe(
        "Area defined by comma-separated longitude latitude pairs. Use 3 to 200 pairs. The last point connects to the first automatically. A page contains the matching homes among one page of Zillow results for the surrounding rectangle, so it may be short or empty. Follow pagination.next when available.",
    ).optional(),
    map_bounds: z.string().describe("Map rectangle as north,east,south,west.")
        .optional(),
    status: z.enum(["for_sale", "for_rent", "sold"]).describe(
        "Listing status. Default 'for_sale'.",
    ).optional(),
    property_type: z.enum([
        "house",
        "condo",
        "townhouse",
        "multi_family",
        "land",
        "manufactured",
        "apartment",
    ]).describe("Restrict results to one property type.").optional(),
    sort: z.enum([
        "recommended",
        "newest",
        "price_asc",
        "price_desc",
        "beds",
        "sqft",
        "baths",
        "rental_priority",
        "recently_changed",
    ]).describe(
        "Sort listings by relevance, date, price, rooms or floor area. Rental priority requires rentals. Recently changed orders the selected page by published price changes and sales before the result limit. Undated listings follow in Zillow order. Other edits are unavailable. With recently_changed, each page is sorted by the latest published price change or sale date before the limit is applied. Undated listings come last. This order does not cover all edits across all pages. Default 'recommended'.",
    ).optional(),
    page: z.number().int().min(1).max(20).describe(
        "One-based result page. Follow pagination.next for another page. A search exposes at most 20 pages. Default 1.",
    ).optional(),
    property_types: z.array(
        z.enum([
            "house",
            "condo",
            "townhouse",
            "multi_family",
            "land",
            "manufactured",
            "apartment",
        ]),
    ).min(1).max(100).describe(
        "Home types to include as an array. Choose this field or property_type.",
    ).optional(),
    listing_types: z.array(
        z.enum([
            "fsba",
            "fsbo",
            "new_construction",
            "coming_soon",
            "auction",
            "foreclosure",
            "foreclosed",
            "preforeclosure",
        ]),
    ).min(1).max(100).describe(
        "For-sale listing categories as an array. Use fsba for agent listings and fsbo for owner listings.",
    ).optional(),
    days_on_zillow: z.enum([
        "1_day",
        "1_week",
        "2_weeks",
        "1_month",
        "3_months",
        "6_months",
        "12_months",
        "24_months",
        "36_months",
    ]).describe(
        "Include homes listed or sold within this time window. Omit for any time.",
    ).optional(),
    include_pending: z.boolean().describe(
        "Include pending and under-contract homes in for-sale results.",
    ).optional(),
    include_backup_offers: z.boolean().describe(
        "Include homes accepting backup offers in for-sale results.",
    ).optional(),
    include_room_for_rent: z.boolean().describe(
        "Include individual rooms alongside entire homes in rental results.",
    ).optional(),
    only_price_reductions: z.boolean().describe(
        "Restrict active listings to those with a price reduction.",
    ).optional(),
    limit: z.number().int().min(1).max(25).describe(
        "Return at most this many listings from the selected Zillow page. By default return the full page.",
    ).optional(),
}).strict();

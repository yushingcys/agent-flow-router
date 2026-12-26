// Mirrors https://api.crawl4ai.com/tools/google-maps-places, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    limit: z.number().int().min(1).max(100).describe(
        "`limit`: places (default 20, max 100)",
    ).optional(),
    location: z.string().describe(
        '`location`: city or area ("Austin, TX"), or empty, the place ' +
            "in the query",
    ).optional(),
    min_rating: z.number().int().describe(
        "`min_rating`: 1 to 5 stars, only places rated that or more, " +
            "unrated left out. Default 0.",
    ).optional(),
    price: z.boolean().describe(
        "`price`: true adds the price level ($ to $$$$) of food places, " +
            "+2 s. Default false.",
    ).optional(),
    query: z.string().min(1).describe(
        '`query`: what you type in Maps ("coffee")',
    ),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Google Maps Places",
        summary: "Search Google Maps for businesses and places with address, " +
            "rating, phone and hours.",
        description:
            "The places Google Maps lists for a search, in Google's order, " +
            "one row per place: name, place id and cid, category, address, " +
            "map point, rating and review count, phone, website, today's " +
            "hours, open, temporarily or permanently closed, Maps link. " +
            '`query`: what you type in Maps ("coffee"); `location`: city or ' +
            'area ("Austin, TX"), or empty, the place in the query; ' +
            "`limit`: places (default 20, max 100); `price`: true adds the " +
            "price level ($ to $$$$) of food places, +2 s; `min_rating`: 1 " +
            "to 5 stars, only places rated that or more, unrated left out. " +
            "None found: no rows, free. 1 to 3 s for 20 places.",
        docsUrl: "https://crawl4ai.com/tools/google-maps-places",
        categories: ["maps"],
        notes: [
            "Rows carry: position, place_id, cid, name, category, " +
            "categories, address, street, city, region, postal_code, " +
            "country, latitude, longitude, rating, review_count, phone, " +
            "website, hours, business_status, price_level, url.",
            "Cost in credits ($0.001 each): 1.5 to 2 credits for up to 100 " +
            "places; hotels: 0.5 more per 20 places after the first 20; " +
            "price: true adds 2; at most 23 credits a run.",
        ],
    },
    endpoint: "/google/maps-places",
    request: { method: "POST", path: "/tools/google-maps-places" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: ({ data }) => ({
            counts: {
                CREDIT: Math.round(
                    1000 * (data.input.body.price === true ? 4 : 2),
                ),
            },
        }),
    },
});

import { z } from "zod";

/** Strale `usgs-earthquake-search` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    end_time: z.string().describe("Latest event time, ISO date or datetime")
        .optional(),
    latitude: z.number().describe(
        "Centre latitude for a radius search (requires longitude)",
    ).optional(),
    limit: z.number().int().describe("Events to return, 1-100. Default: 20")
        .optional(),
    longitude: z.number().describe(
        "Centre longitude for a radius search (requires latitude)",
    ).optional(),
    max_magnitude: z.number().describe("Maximum magnitude").optional(),
    max_radius_km: z.number().describe(
        "Search radius around the centre in km. Default: 500",
    ).optional(),
    min_magnitude: z.number().describe("Minimum magnitude. Default: 4.5")
        .optional(),
    order: z.string().describe(
        "time (newest first, default) or magnitude (largest first)",
    ).optional(),
    start_time: z.string().describe(
        "Earliest event time, ISO date or datetime. Default: 30 days ago",
    ).optional(),
});

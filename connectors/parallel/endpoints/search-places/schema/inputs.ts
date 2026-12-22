import { z } from "zod";
import { zParallelLocation } from "../../../schema/location.ts";

/** POST /v1/places/search body - docs.parallel.ai public-openapi.json
 *  (read 2026-12-22). `location` is nullable on the wire only for the
 *  deprecated latitude/longitude form; the docs call it required. */
export const zParallelPlacesBody = z.looseObject({
    query: z.string().min(1).max(200).describe(
        "What to find, e.g. 'ramen', '24 hour pharmacy' or a place's name.",
    ),
    location: zParallelLocation.describe(
        "Where to search: {country_code, near} or {latitude, longitude}. " +
            "Send coordinates only when you know them.",
    ),
    max_distance_km: z.number().positive().describe(
        "Only places within this many km of the center.",
    ).optional(),
    open_now: z.boolean().describe(
        "Only places open right now, in their own time zone.",
    ).optional(),
    mode: z.enum(["fast", "advanced"]).describe(
        "'fast' costs $0.001 and returns fewer results; 'advanced' (vendor " +
            "default) costs $0.005.",
    ).optional(),
    advanced_settings: z.looseObject({
        max_results: z.number().int().min(1).max(20).describe(
            "Results to return (vendor default 20). Does not change the price.",
        ).optional(),
    }).describe("Result count.").optional(),
});

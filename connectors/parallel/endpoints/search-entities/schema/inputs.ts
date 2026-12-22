import { z } from "zod";

/** POST /v1beta/findall/entity-search body - docs.parallel.ai
 *  public-openapi.json (read 2026-12-22). */
export const zParallelEntitySearchBody = z.looseObject({
    entity_type: z.enum(["people", "companies"]).describe(
        "What to search for.",
    ),
    objective: z.string().min(1).describe(
        "Who or what you want, in plain language, e.g. 'heads of growth at " +
            "seed-stage fintech startups in New York'.",
    ),
    match_limit: z.number().int().min(5).max(1000).describe(
        "Most entities to return (5-1000). The first 100 are included; each " +
            "one above costs $0.00005.",
    ).optional(),
});

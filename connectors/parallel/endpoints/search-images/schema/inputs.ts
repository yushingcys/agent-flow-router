import { z } from "zod";

/** POST /v1/images/search body - docs.parallel.ai public-openapi.json
 *  (read 2026-12-22). */
export const zParallelImagesBody = z.looseObject({
    search_queries: z.array(z.string().min(1).max(200)).min(1).describe(
        "Keyword image queries. Only the first 3 are used.",
    ),
    objective: z.string().max(5000).describe(
        "The images you want, in plain language.",
    ).optional(),
    mode: z.enum(["fast", "advanced"]).describe(
        "'fast' costs $0.001; 'advanced' (vendor default) costs $0.005 and " +
            "returns higher-quality results.",
    ).optional(),
    advanced_settings: z.looseObject({
        max_results: z.number().int().min(1).max(20).describe(
            "Results to return (vendor default 10). Does not change the price.",
        ).optional(),
        location: z.string().length(2).describe(
            "ISO 3166-1 alpha-2 country code for geo-targeted results.",
        ).optional(),
        source_policy: z.looseObject({
            include_domains: z.array(z.string()).describe(
                "Only images on pages from these domains.",
            ).optional(),
            exclude_domains: z.array(z.string()).describe(
                "Never images on or from these domains.",
            ).optional(),
        }).describe("Domain filters.").optional(),
    }).describe("Result count, location and domain settings.").optional(),
});

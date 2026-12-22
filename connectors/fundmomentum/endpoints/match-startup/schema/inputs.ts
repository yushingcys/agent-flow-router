import { z } from "zod";

/** POST /v1/match body - fundmomentum.vc/openapi.json (read 2026-12-22). */
export const zStartupMatchBody = z.looseObject({
    description: z.string().min(1).max(500).describe(
        "The startup in plain language: what it does, for whom, and the " +
            "round. At most 500 characters.",
    ),
    stage: z.enum([
        "pre_seed",
        "seed",
        "series_a",
        "series_b",
        "series_c",
        "growth",
        "late_stage",
    ]).describe("The round you are raising.").optional(),
    country: z.string().describe(
        "Country spelled out in full, e.g. 'Germany'.",
    ).optional(),
    region: z.enum(["DACH", "EU", "Nordics", "UK", "US"]).describe(
        "Preferred region. Boosts funds there, never excludes others.",
    ).optional(),
});

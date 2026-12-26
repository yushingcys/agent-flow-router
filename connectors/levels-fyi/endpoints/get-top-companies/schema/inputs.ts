import { z } from "zod";
import { benchmarkFields } from "../../../schema/common.ts";

/** GET /v1/api/benchmark/{jobFamilySlug}/top-companies query. */
export const zTopCompaniesQuery = z.object({
    ...benchmarkFields,
    percentile: z.number().min(1).max(99).describe(
        "Percentile to rank by, 1-99 (vendor default 50).",
    ).optional(),
    limit: z.number().int().min(1).max(50).describe(
        "Number of companies, 1-50 (vendor default 10).",
    ).optional(),
}).strict();

import { z } from "zod";
import { benchmarkFields, zCompanyValuations } from "../../../schema/common.ts";

/** POST /v1/api/benchmark/{jobFamilySlug} body. */
export const zBenchmarkBody = z.object({
    ...benchmarkFields,
    companyValuations: zCompanyValuations.optional(),
    customPercentile: z.number().describe(
        "One more percentile to compute, e.g. 95.",
    ).optional(),
}).strict();

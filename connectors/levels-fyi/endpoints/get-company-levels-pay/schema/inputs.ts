import { z } from "zod";
import { benchmarkFields } from "../../../schema/common.ts";

/** GET /v1/api/benchmark/{jobFamilySlug}/by-level query. */
export const zByLevelQuery = z.object({
    companySlug: z.string().min(1).describe(
        "Company whose internal levels to break pay down by, e.g. " + "google.",
    ),
    ...benchmarkFields,
}).strict();

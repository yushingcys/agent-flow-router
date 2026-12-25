import { z } from "zod";
import { benchmarkFields, zCompanyValuations } from "../../../schema/common.ts";

/** POST /v1/api/benchmark/{jobFamilySlug}/data body. */
export const zSalaryRecordsBody = z.object({
    ...benchmarkFields,
    companyValuations: zCompanyValuations.optional(),
    levelSlugs: z.array(z.string().min(1)).describe(
        "Only these company-internal level slugs, e.g. l5. Better " +
            "than normalizedLevels for one company's own ladder.",
    ).optional(),
    searchText: z.string().min(1).describe(
        "Text to match in the record: company, title, level and so on.",
    ).optional(),
    sortBy: z.enum(["offer_date", "total_compensation", "base_salary"])
        .describe("Column to sort by (vendor default offer_date).").optional(),
    sortOrder: z.enum(["ASC", "DESC"]).describe(
        "Sort order (vendor default DESC).",
    ).optional(),
    limit: z.number().int().min(1).describe(
        "Number of records (vendor default 10).",
    ).optional(),
    offset: z.number().int().min(0).describe("Records to skip.").optional(),
}).strict();

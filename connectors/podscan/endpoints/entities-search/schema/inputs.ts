import { z } from "zod";
import { zEntityRole, zPage } from "../../../schema/common.ts";

/** GET /entities/search */
export const zQueryParams = z.strictObject({
    query: z.string().min(1).describe(
        'Words must all appear. Supports AND, OR, NOT, "exact phrase", ' +
            '"near phrase"~5, (groups), -exclude and wild* endings.',
    ),
    search_fields: z.string().describe(
        "Comma-separated: name, company, occupation, industry (default " +
            "all).",
    ).optional(),
    type: z.enum(["person", "organization"]).describe(
        "Only people or only organizations.",
    ).optional(),
    role: zEntityRole.describe("Only this role.").optional(),
    min_appearances: z.number().int().min(0).describe("Fewest appearances.")
        .optional(),
    order_by: z.enum([
        "best_match",
        "name",
        "total_appearances",
        "hosts_count",
        "guests_count",
        "type",
    ]).describe("Sort field.").optional(),
    order_dir: z.enum(["asc", "desc"]).describe(
        "Sort direction (default desc).",
    ).optional(),
    per_page: z.number().int().min(1).max(100).describe(
        "Results per page (default 25, max 100).",
    ).optional(),
    page: zPage,
});

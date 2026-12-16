import { z } from "zod";

/** `POST /screener/companydb/search` request body (docs.crustdata.com). */
export const zCompanySearchBody = z.strictObject({
    filters: z.record(z.string(), z.unknown()).describe(
        "Crustdata filter expression object, e.g. `{ filter_type: 'headcount', type: '>=', value: 50 }` " +
            "or a compound `{ op: 'and', conditions: [...] }` tree.",
    ),
    limit: z.number().int().min(1).max(1000).optional().describe(
        "Maximum companies to return per page (1-1000, default 25). Billed at 0.03 credits per result.",
    ),
    cursor: z.string().min(1).optional().describe(
        "Pagination cursor returned by a previous search response.",
    ),
    sorts: z.array(
        z.strictObject({
            column: z.string().min(1).describe(
                "Column name to sort by, e.g. 'headcount.linkedin_headcount'.",
            ),
            order: z.enum(["asc", "desc"]).describe("Sort direction."),
        }),
    ).optional().describe("Optional sort orderings for matching companies."),
});

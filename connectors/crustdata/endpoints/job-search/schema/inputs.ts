import { z } from "zod";

/** `POST /job/search` request body (`x-api-version: 2025-11-01`). */
export const zJobSearchBody = z.strictObject({
    filters: z.record(z.string(), z.unknown()).describe(
        "Structured Crustdata v2 filter object combining job_details.*, location.*, metadata.*, and company.* conditions.",
    ).optional(),
    limit: z.number().int().min(0).max(1000).describe(
        "Maximum job listings to return per page (0-1000, default 20). Set 0 to return total_count only at 0 credits.",
    ).optional(),
    cursor: z.string().min(1).describe(
        "Opaque pagination cursor (`next_cursor`) from a previous response.",
    ).optional(),
    fields: z.array(z.string().min(1)).describe(
        "Optional dot-path field groups to include (e.g. `['job_details', 'company.basic_info.name', 'location', 'metadata']`).",
    ).optional(),
    sorts: z.array(
        z.strictObject({
            field: z.string().min(1).describe(
                "Field path to sort by, e.g. 'metadata.date_added'.",
            ),
            order: z.enum(["asc", "desc"]).describe("Sort direction."),
        }),
    ).describe("Optional sort orderings for matching job postings.").optional(),
});

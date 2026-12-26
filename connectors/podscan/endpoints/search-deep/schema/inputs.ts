import { z } from "zod";
import { zPage } from "../../../schema/common.ts";

/** GET /search/deep */
export const zQueryParams = z.strictObject({
    query: z.string().min(1).describe(
        'Words must all appear. Supports AND, OR, NOT, "exact phrase", ' +
            '"near phrase"~5, (groups), -exclude and wild* endings.',
    ),
    search_fields: z.string().describe(
        "Comma-separated: transcription, title, description (default all).",
    ).optional(),
    order_by: z.enum([
        "best_match",
        "posted_at",
        "title",
        "podcast_rating",
        "created_at",
    ]).describe("Sort field.").optional(),
    order_dir: z.enum(["asc", "desc"]).describe(
        "Sort direction (default desc).",
    ).optional(),
    per_page: z.number().int().min(1).max(50).describe(
        "Results per page (default 10, max 50).",
    ).optional(),
    page: zPage,
});

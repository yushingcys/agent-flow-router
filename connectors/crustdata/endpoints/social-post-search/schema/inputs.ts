import { z } from "zod";

/** `POST /social_post/search` request body (`x-api-version: 2025-11-01`). */
export const zSocialPostSearchBody = z.strictObject({
    filters: z.record(z.string(), z.unknown()).describe(
        "Structured Crustdata v2 filter object over post text, hashtags, date_posted, actor.*, engagement.*, reactors.*, and comments.*.",
    ),
    limit: z.number().int().min(0).max(1000).describe(
        "Maximum social posts to return per page (0-1000, default 20). Set 0 to return total_count only at 0 credits.",
    ).optional(),
    cursor: z.string().min(1).describe(
        "Opaque pagination cursor (`next_cursor`) from a previous response.",
    ).optional(),
    fields: z.array(z.string().min(1)).describe(
        "Optional dot-path field groups to return (e.g. `['share_url', 'text', 'date_posted', 'actor', 'engagement']`).",
    ).optional(),
    sorts: z.array(
        z.strictObject({
            field: z.string().min(1).describe(
                "Field path to sort by, e.g. 'date_posted'.",
            ),
            order: z.enum(["asc", "desc"]).describe("Sort direction."),
        }),
    ).describe("Optional sort orderings for matching social posts.").optional(),
});

import { z } from "zod";

/** GET /instagram/hashtag-posts query (https://litescrape.com/docs/instagram-hashtag-posts, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramHashtagPostsQuery = z.object({
    hashtag: z.string().min(1).max(100).regex(/^#?[\p{L}\p{N}_]+$/u).describe(
        "Enter one hashtag with or without the leading #. Matching ignores case and preserves underscores. A topic page may have no exact matches.",
    ),
    sort: z.enum(["top", "recent"]).describe(
        "Choose top for most likes first or recent for newest first. Top places hidden like counts last. Sorting applies within each page. Publication times are Unix seconds. Default 'top'.",
    ).optional(),
    cursor: z.string().min(1).max(8192).describe(
        "Pass next_cursor from the previous response for this hashtag. Omit it for the first page. Later pages can include newer posts.",
    ).optional(),
}).strict();

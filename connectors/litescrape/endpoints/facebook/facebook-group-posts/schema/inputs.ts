import { z } from "zod";

/** GET /facebook/group-posts query (https://litescrape.com/docs/facebook-group-posts, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zFacebookGroupPostsQuery = z.object({
    group_id: z.string().regex(/^[1-9][0-9]{0,23}$/).describe(
        "Numeric Facebook group ID. Provide this or a public group URL.",
    ).optional(),
    url: z.string().max(2048).regex(
        /^https:\/\/(?:(?:www|m)\.)?facebook\.com\/groups\/[A-Za-z0-9][A-Za-z0-9._-]{0,99}(?:\/[^\s\\?#]*)?(?:[?#][^\s\\]*)?$/,
    ).describe(
        "Public Facebook group URL or a link to a post inside that group.",
    ).optional(),
    sort: z.enum([
        "RECENT_ACTIVITY",
        "TOP_POSTS",
        "CHRONOLOGICAL",
        "CHRONOLOGICAL_LISTINGS",
    ]).describe(
        "Facebook's feed order. CHRONOLOGICAL requires newest publication times first. RECENT_ACTIVITY and TOP_POSTS can include older posts first. CHRONOLOGICAL_LISTINGS requires a public sales feed. Facebook must return the selected group and feed order. CHRONOLOGICAL also checks that new posts stay in descending publication order across pages. RECENT_ACTIVITY and TOP_POSTS can surface older posts first. CHRONOLOGICAL_LISTINGS requires a public sales feed. Some open groups still require sign-in to see posts. Default 'RECENT_ACTIVITY'.",
    ).optional(),
    pages: z.number().int().min(1).max(10).describe(
        "Read up to ten consecutive pages in one request. The first page includes the opening post when available. A short feed or time limit may return fewer pages. The continuation skips up to 120 recently returned posts. Choose 1 to 10 pages. The first page includes the opening preview when available. A short feed or a time limit can end the batch early. For multi-page requests, pages_read counts the pages read, including pages containing only repeated posts. Use the next page token when available. Default 1.",
    ).optional(),
    next_page_token: z.string().min(100).max(32768).regex(
        /^ct2_[A-Za-z0-9_-]+$/,
    ).describe(
        "Use the same group and sort. You can change pages or switch to the returned group ID. A page with no new posts may still have a continuation. Continue with the same group and sort. You can change the requested page count or switch from a group URL to the returned numeric group ID. Recent posts are not repeated on later pages. A page containing no new posts may still return a token.",
    ).optional(),
}).strict();

import { z } from "zod";

/** GET /instagram/reels query (https://litescrape.com/docs/instagram-reels, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramReelsQuery = z.object({
    handle: z.string().min(1).max(30).regex(/^[A-Za-z0-9_.]+$/).describe(
        "Instagram username without @.",
    ).optional(),
    user_id: z.string().min(1).max(30).regex(/^[1-9][0-9]*$/).describe(
        "Instagram account ID. Supply a username or a numeric account ID. If you supply both, they must match.",
    ).optional(),
    require_play_counts: z.boolean().describe(
        "Fail unbilled if any Reel has no play count. The Instagram play count excludes Facebook views. Requiring play counts may reduce the number of pages returned. Default false.",
    ).optional(),
    trim: z.boolean().describe(
        "Return a compact version of each Reel. Default false.",
    ).optional(),
    cursor: z.string().min(1).max(32768).describe(
        "Pass pagination.next_page_token from the same profile. A batch cursor lasts one hour. You may change the number of pages or the result format when resuming. A batch cursor helps avoid repeats across the 96 most recent Reels. Later results may change if the profile changes.",
    ).optional(),
    pages: z.number().int().min(1).max(10).describe(
        "Read up to ten consecutive public Reels tab pages. The default is one. Each call returns up to 24 different Reels and can return fewer. Use the returned cursor to resume at the next unread page. When you set pages, pages_read counts complete pages, including pages with no new results.",
    ).optional(),
}).strict();

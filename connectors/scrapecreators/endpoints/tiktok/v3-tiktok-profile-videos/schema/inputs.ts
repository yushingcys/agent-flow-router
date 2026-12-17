// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v3/tiktok/profile/videos inputs. */
export const zQuery = z.object({
    handle: z.string().describe("TikTok handle"),
    user_id: z.string().describe(
        "TikTok user id. Use this for faster responses.",
    ).optional(),
    sort_by: z.enum(["latest", "popular"]).describe("What to sort by")
        .optional(),
    region: z.string().describe(
        "Country code passed to the profile-feed source. Defaults to US. If a profile should have videos but returns none, try another relevant two-letter country code. Changing this value does not guarantee that region-restricted posts will appear.",
    ).optional(),
    include_pinned: z.boolean().describe(
        "Whether to include pinned posts. Defaults to true. Set to false to exclude posts marked as pinned, including with trim=true. Keep this value unchanged while paginating. Filtering can produce shorter or empty pages; follow has_more and max_cursor. Successful pages still cost 1 credit, including em...",
    ).optional(),
    trim: z.boolean().describe(
        "Set to true for a trimmed down version of the response",
    ).optional(),
    max_cursor: z.string().describe(
        "Cursor to get more videos. Get 'max_cursor' from previous response.",
    ).optional(),
});

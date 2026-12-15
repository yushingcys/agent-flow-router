// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v2/instagram/user/posts inputs. */
export const zQuery = z.object({
    handle: z.string().describe("Instagram handle"),
    region: z.string().describe(
        "Two-letter country code (ASCII letters, case-insensitive), for example TH. When set, lookup attempts target only that country; Instagram may still not return the requested content. Omit it to keep the usual behavior. Keep the same region on subsequent pages.",
    ).optional(),
    require_play_counts: z.boolean().describe(
        "Only the literal query value 'true' enables this check. It requires play_count on each returned video post; a real 0 is valid. It does not require ig_play_count or view counts, or counts on photos. If a required play_count is missing or null, the request returns an error without charging credits ...",
    ).optional(),
    trim: z.boolean().describe("Set to true to get a trimmed response")
        .optional(),
    next_max_id: z.string().describe("Cursor to get next page of results.")
        .optional(),
});

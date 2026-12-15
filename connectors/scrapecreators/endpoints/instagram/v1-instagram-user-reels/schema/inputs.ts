// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/instagram/user/reels inputs. */
export const zQuery = z.object({
    user_id: z.string().describe(
        "Instagram user id. Use this for faster response times.",
    ).optional(),
    handle: z.string().describe(
        "Instagram handle. Use user_id for faster response times.",
    ).optional(),
    region: z.string().describe(
        "Two-letter country code (ASCII letters, case-insensitive), for example TH. When set, lookup attempts target only that country; Instagram may still not return the requested content. Omit it to keep the usual behavior. Keep the same region on subsequent pages.",
    ).optional(),
    require_play_counts: z.boolean().describe(
        "Only the literal query value 'true' enables this check. It requires a numeric, nonnegative play_count on every returned Reel, in both full responses (items[].media.play_count) and trim=true responses (items[].play_count); a real 0 is valid. A missing, null, nonnumeric or negative play_count retur...",
    ).optional(),
    trim: z.boolean().describe(
        "Set to true for a trimmed down version of the response",
    ).optional(),
    max_id: z.string().describe(
        "Max id to get more reels. Get 'max_id' from previous response.",
    ).optional(),
});

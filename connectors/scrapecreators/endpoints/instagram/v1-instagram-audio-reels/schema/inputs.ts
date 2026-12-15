// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/instagram/audio/reels inputs. */
export const zQuery = z.object({
    audio_id: z.string().describe(
        "The audio id from the Instagram audio page URL.",
    ),
    cursor: z.string().describe(
        "Pagination cursor returned by Instagram from the previous response.",
    ).optional(),
});

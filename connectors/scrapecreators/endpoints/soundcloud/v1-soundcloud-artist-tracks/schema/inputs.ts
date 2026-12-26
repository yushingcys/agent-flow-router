// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/soundcloud/artist/tracks inputs. */
export const zQuery = z.object({
    handle: z.string().describe(
        "SoundCloud artist handle. If you'd prefer to use the URL instead, you can use the url parameter instead.",
    ).optional(),
    url: z.string().describe(
        "SoundCloud artist tracks URL. If you'd prefer to use the handle instead, you can use the handle parameter instead.",
    ).optional(),
    cursor: z.string().describe(
        "Cursor to get more tracks. Get 'cursor' from previous response.",
    ).optional(),
});

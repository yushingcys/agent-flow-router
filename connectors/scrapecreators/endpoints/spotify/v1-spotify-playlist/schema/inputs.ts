// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/spotify/playlist inputs. */
export const zQuery = z.object({
    id: z.string().describe(
        "Spotify playlist id. If you'd prefer to use the URL instead, you can use the url parameter instead.",
    ).optional(),
    url: z.string().describe(
        "Spotify playlist URL. If you'd prefer to use the id instead, you can use the id parameter instead.",
    ).optional(),
    cursor: z.string().describe(
        "Cursor returned by the previous response. Omit it for the first page.",
    ).optional(),
});

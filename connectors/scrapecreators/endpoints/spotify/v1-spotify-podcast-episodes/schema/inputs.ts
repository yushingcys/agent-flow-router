// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/spotify/podcast/episodes inputs. */
export const zQuery = z.object({
    id: z.string().describe(
        "Spotify podcast id. If you'd prefer to use the URL instead, you can use the url parameter instead.",
    ).optional(),
    url: z.string().describe(
        "Spotify podcast URL. If you'd prefer to use the id instead, you can use the id parameter instead.",
    ).optional(),
    cursor: z.number().describe(
        "Cursor returned by the previous response. Omit for the first page.",
    ).optional(),
});

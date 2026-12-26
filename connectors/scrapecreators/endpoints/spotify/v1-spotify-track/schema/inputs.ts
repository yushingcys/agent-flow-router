// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/spotify/track inputs. */
export const zQuery = z.object({
    id: z.string().describe(
        "Spotify track id. If you'd prefer to use the URL instead, you can use the url parameter instead.",
    ).optional(),
    url: z.string().describe(
        "Spotify song URL. If you'd prefer to use the id instead, you can use the id parameter instead.",
    ).optional(),
});

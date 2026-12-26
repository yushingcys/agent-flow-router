import { z } from "zod";

/** GET /spotify/item query (https://litescrape.com/docs/spotify-item, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zSpotifyItemQuery = z.object({
    kind: z.enum(["track", "album", "artist", "playlist"]).describe(
        "Spotify item type.",
    ),
    id: z.string().regex(/^[a-zA-Z0-9]{22}$/).describe(
        "22-character Spotify identifier.",
    ),
}).strict();

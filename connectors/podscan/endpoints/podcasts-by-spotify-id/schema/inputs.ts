import { z } from "zod";

/** GET /podcasts/search/by/spotifyid */
export const zQueryParams = z.strictObject({
    spotify_id: z.string().min(1).describe("The Spotify show id."),
});

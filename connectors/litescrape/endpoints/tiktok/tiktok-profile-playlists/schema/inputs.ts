import { z } from "zod";

/** GET /tiktok/profile-playlists query (https://litescrape.com/docs/tiktok-profile-playlists, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zTiktokProfilePlaylistsQuery = z.object({
    handle: z.string().regex(/^[A-Za-z0-9_][A-Za-z0-9_.]{0,23}$/).describe(
        "Enter the public TikTok username without the @ sign.",
    ),
}).strict();

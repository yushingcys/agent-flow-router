import { z } from "zod";

/** GET /soundcloud/track query (https://litescrape.com/docs/soundcloud-track, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zSoundcloudTrackQuery = z.object({
    artist: z.string().regex(/^[a-zA-Z0-9_-]{1,100}$/).describe(
        "SoundCloud artist name from the track URL.",
    ),
    track: z.string().regex(/^[a-zA-Z0-9_-]{1,200}$/).describe(
        "Track slug from the SoundCloud URL.",
    ),
}).strict();

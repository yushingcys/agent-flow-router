// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/apple-music/search inputs. */
export const zQuery = z.object({
    query: z.string().describe("Search query"),
    type: z.string().describe(
        "Result type to return. Use all, song, album, artist, playlist, station, music_video, or radio_episode.",
    ).optional(),
});

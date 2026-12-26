// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/apple-music/track inputs. */
export const zQuery = z.object({
    id: z.string().describe(
        "Apple Music song id. Some songs have standalone song URLs; for album tracks, use the url parameter.",
    ).optional(),
    url: z.string().describe("Apple Music song URL or album track URL.")
        .optional(),
});

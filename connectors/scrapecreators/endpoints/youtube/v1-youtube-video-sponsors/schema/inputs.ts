// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/youtube/video/sponsors inputs. */
export const zQuery = z.object({
    url: z.string().describe("YouTube video or short URL"),
    language: z.string().describe(
        "2 letter language code used for transcript lookup, ie 'en', 'es', 'fr' etc.",
    ).optional(),
});

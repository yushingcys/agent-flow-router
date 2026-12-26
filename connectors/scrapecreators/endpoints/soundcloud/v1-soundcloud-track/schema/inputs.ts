// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/soundcloud/track inputs. */
export const zQuery = z.object({
    url: z.string().describe("SoundCloud track URL."),
});

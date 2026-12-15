// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/tiktok/song/videos inputs. */
export const zQuery = z.object({
    clipId: z.string().describe(
        "This is clipId. Can be found on a url like so: https://www.tiktok.com/music/That%27s-Who-I-Praise-7370375686554782506, where 7370375686554782506 is the clipId",
    ).optional(),
    cursor: z.number().describe("The cursor to get the next page of results.")
        .optional(),
});

// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/youtube/search/hashtag inputs. */
export const zQuery = z.object({
    hashtag: z.string().describe("Hashtag to search for"),
    type: z.enum(["all", "shorts"]).describe(
        "Search for all types of content or only shorts",
    ).optional(),
    continuationToken: z.string().describe(
        "Continuation token to get more videos. Get 'continuationToken' from previous response.",
    ).optional(),
});

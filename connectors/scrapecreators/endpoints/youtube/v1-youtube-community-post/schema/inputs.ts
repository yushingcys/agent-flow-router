// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/youtube/community-post inputs. */
export const zQuery = z.object({
    url: z.string().describe("The URL of the YouTube community post to get"),
});

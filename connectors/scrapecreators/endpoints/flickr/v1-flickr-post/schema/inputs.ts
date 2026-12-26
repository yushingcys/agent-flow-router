// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/flickr/post inputs. */
export const zQuery = z.object({
    url: z.string().describe("Full public Flickr post URL."),
});

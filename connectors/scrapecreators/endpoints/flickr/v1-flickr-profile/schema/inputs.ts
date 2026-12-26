// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/flickr/profile inputs. */
export const zQuery = z.object({
    url: z.string().describe("Flickr profile or photostream URL."),
});

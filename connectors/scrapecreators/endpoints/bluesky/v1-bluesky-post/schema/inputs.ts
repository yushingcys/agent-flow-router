// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/bluesky/post inputs. */
export const zQuery = z.object({
    url: z.string().describe("Bluesky post URL"),
});

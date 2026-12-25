// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/spotify/profile inputs. */
export const zQuery = z.object({
    url: z.string().describe("Public Spotify user profile URL."),
});

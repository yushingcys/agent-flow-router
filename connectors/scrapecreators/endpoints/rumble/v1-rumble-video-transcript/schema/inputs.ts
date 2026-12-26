// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/rumble/video/transcript inputs. */
export const zQuery = z.object({
    url: z.string().describe("Rumble video URL."),
});

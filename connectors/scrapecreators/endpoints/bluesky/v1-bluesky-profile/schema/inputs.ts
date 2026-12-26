// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/bluesky/profile inputs. */
export const zQuery = z.object({
    handle: z.string().describe("Bluesky handle"),
});

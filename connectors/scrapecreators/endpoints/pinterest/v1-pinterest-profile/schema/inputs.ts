// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/pinterest/profile inputs. */
export const zQuery = z.object({
    url: z.string().describe(
        "A Pinterest profile URL (not a board or Pin URL).",
    ),
});

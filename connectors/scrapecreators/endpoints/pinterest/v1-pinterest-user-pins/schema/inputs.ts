// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/pinterest/user/pins inputs. */
export const zQuery = z.object({
    handle: z.string().describe("Pinterest username, not a profile URL."),
    feed: z.enum(["profile", "created"]).describe(
        "profile (default): Public Pins from the profile, which can include both created and saved Pins. created: Only Pins from the profile's Created tab.",
    ).optional(),
    cursor: z.string().describe(
        "Pass the cursor from the previous page with the same handle and feed.",
    ).optional(),
});

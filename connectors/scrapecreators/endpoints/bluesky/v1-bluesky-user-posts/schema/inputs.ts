// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/bluesky/user/posts inputs. */
export const zQuery = z.object({
    handle: z.string().describe("Bluesky handle").optional(),
    user_id: z.string().describe(
        "Bluesky 'did'. (For some reason Bluesky calls their user ids, 'did' for whatever reason)",
    ).optional(),
});

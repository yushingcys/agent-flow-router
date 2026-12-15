// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/tiktok/user/followers inputs. */
export const zQuery = z.object({
    handle: z.string().describe("TikTok handle").optional(),
    user_id: z.string().describe("User id. Use this for faster response times.")
        .optional(),
    trim: z.boolean().describe("Set to true to get a trimmed response")
        .optional(),
    min_time: z.number().describe(
        "Used to paginate. Get 'min_time' from previous response.",
    ).optional(),
});

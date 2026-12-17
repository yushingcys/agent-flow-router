// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/instagram/profile/post-count inputs. */
export const zQuery = z.object({
    handle: z.string().describe("Instagram handle"),
    allow_estimated: z.boolean().describe(
        "Set to true to return scaled estimates when Instagram abbreviates counts for profiles with more than 10,000 posts. Defaults to false; false or omitted returns an uncharged 422 when only an estimate is available.",
    ).optional(),
});

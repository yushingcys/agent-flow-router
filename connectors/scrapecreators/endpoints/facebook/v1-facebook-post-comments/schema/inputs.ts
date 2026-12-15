// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/facebook/post/comments inputs. */
export const zQuery = z.object({
    url: z.string().describe("Facebook post URL (or reel URL)").optional(),
    feedback_id: z.string().describe(
        "Using feedback_id (instead of url) will *really* speed up the request. You can get the feedback_id when you make a request to /v1/facebook/post.",
    ).optional(),
    sort: z.enum(["most_relevant", "all"]).describe(
        "Defaults to most_relevant, which can filter comments. Set sort=all to request Facebook's unfiltered view; this does not guarantee every counted comment is available.",
    ).optional(),
    cursor: z.string().describe(
        "Cursor from the previous response to get more comments. Keep the same sort on every cursor page.",
    ).optional(),
});

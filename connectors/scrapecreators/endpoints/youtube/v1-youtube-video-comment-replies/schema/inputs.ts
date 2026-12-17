// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/youtube/video/comment/replies inputs. */
export const zQuery = z.object({
    continuationToken: z.string().describe(
        "Continuation token for the comment replies. Use 'repliesContinuationToken' from the Comments endpoint, or 'continuationToken' from a previous replies response to paginate.",
    ),
});

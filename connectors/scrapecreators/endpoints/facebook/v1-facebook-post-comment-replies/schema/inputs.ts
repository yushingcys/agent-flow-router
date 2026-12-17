// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/facebook/post/comment/replies inputs. */
export const zQuery = z.object({
    feedback_id: z.string().describe(
        "The *feedback_id* of the comment. Be careful, this is not the comment id. You can get the feedback_id from the /v1/facebook/post/comments endpoint.",
    ),
    expansion_token: z.string().describe(
        "Pass the comment's complete, fresh expansion_token from /v1/facebook/post/comments with sort=all for unfiltered replies. Do not reuse a token from the Most relevant view.",
    ),
    cursor: z.string().describe("The cursor to paginate to the next page")
        .optional(),
});

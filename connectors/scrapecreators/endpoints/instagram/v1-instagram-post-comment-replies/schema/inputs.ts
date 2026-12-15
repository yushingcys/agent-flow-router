// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/instagram/post/comment/replies inputs. */
export const zQuery = z.object({
    url: z.string().describe("The Instagram post or reel URL"),
    comment_id: z.string().describe(
        "The parent comment ID from the Comments endpoint",
    ),
    cursor: z.string().describe(
        "The cursor to get more replies. Get `cursor` from the previous response.",
    ).optional(),
});

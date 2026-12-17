// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/facebook/group/posts inputs. */
export const zQuery = z.object({
    url: z.string().describe("The URL of the group").optional(),
    group_id: z.string().describe("The ID of the group").optional(),
    sort_by: z.enum([
        "TOP_POSTS",
        "RECENT_ACTIVITY",
        "CHRONOLOGICAL",
        "CHRONOLOGICAL_LISTINGS",
    ]).describe("How to sort the posts. Defaults to CHRONOLOGICAL.").optional(),
    cursor: z.string().describe("The cursor to paginate to the next page")
        .optional(),
});

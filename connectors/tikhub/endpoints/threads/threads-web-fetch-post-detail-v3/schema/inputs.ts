// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/threads/web/fetch_post_detail_v3 inputs. */
export const zQuery = z.object({
    url: z.string().describe("帖子URL/Post URL"),
});

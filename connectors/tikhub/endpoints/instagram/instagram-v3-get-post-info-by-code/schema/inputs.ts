// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/get_post_info_by_code inputs. */
export const zQuery = z.object({
    code: z.string().describe("帖子短代码/Post shortcode"),
});

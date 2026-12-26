// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/media_id_to_shortcode inputs. */
export const zQuery = z.object({
    media_id: z.string().describe("帖子媒体ID/Post media ID"),
});

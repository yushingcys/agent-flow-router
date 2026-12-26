// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v1/fetch_media_id_by_url inputs. */
export const zQuery = z.object({
    url: z.string().describe("帖子URL/Post URL"),
});

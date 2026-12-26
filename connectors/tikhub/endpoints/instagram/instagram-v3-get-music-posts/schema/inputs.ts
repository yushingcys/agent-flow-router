// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/get_music_posts inputs. */
export const zQuery = z.object({
    audio_cluster_id: z.string().describe("音频ID/Audio ID"),
    max_id: z.string().describe("翻页游标/Pagination cursor").optional(),
});

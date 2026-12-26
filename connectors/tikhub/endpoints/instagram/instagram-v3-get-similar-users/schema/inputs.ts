// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/get_similar_users inputs. */
export const zQuery = z.object({
    user_id: z.string().describe("目标用户ID/Target user ID"),
});

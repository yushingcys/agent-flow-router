// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/user_id_to_username inputs. */
export const zQuery = z.object({
    user_id: z.string().describe("用户ID/User ID"),
});

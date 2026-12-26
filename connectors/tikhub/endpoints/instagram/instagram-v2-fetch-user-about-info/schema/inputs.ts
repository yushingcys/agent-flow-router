// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v2/fetch_user_about_info inputs. */
export const zQuery = z.object({
    username: z.string().describe("用户名/Username").optional(),
    user_id: z.string().describe("用户ID/User ID").optional(),
});

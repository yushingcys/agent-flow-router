// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/get_user_brief inputs. */
export const zQuery = z.object({
    user_id: z.string().describe("用户ID/User ID"),
    username: z.string().describe("用户名/Username"),
});

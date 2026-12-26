// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/get_user_former_usernames inputs. */
export const zQuery = z.object({
    username: z.string().describe("用户名/Username"),
});

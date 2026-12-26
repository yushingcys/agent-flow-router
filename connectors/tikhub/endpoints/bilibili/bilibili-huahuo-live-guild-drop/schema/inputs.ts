// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/bilibili/huahuo/live_guild_drop inputs. */
export const zQuery = z.object({
    name: z.string().describe("按名称模糊过滤，空=全部").optional(),
});

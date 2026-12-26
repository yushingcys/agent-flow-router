// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/bilibili/huahuo/x_huo_date_options inputs. */
export const zQuery = z.object({
    rank_date_type: z.number().int().describe("榜单周期：1=月度榜 2=季度榜")
        .optional(),
});

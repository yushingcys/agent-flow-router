// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/bilibili/huahuo/popular_goods_industry_up_list inputs. */
export const zQuery = z.object({
    x_huo_industry_id: z.number().int().describe(
        "行业ID，取值见 x_huo_industry_drop?scene=2",
    ),
    page: z.number().int().min(1).optional(),
});

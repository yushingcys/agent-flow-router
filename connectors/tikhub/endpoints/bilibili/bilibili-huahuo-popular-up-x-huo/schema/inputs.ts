// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/bilibili/huahuo/popular_up_x_huo inputs. */
export const zQuery = z.object({
    x_huo_industry_id: z.number().int().describe(
        "行业ID，取值见 x_huo_industry_drop",
    ),
    rank_date_type: z.number().int().describe("榜单周期：1=月度榜 2=季度榜")
        .optional(),
    rank_date: z.string().nullable().describe(
        "榜单期数 `YYYY-MM`，取值见 x_huo_date_options；留空取最新一期",
    ).optional(),
    page: z.number().int().min(1).optional(),
});

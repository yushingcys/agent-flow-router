// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/bilibili/huahuo/popular_goods_list inputs. */
export const zQuery = z.object({
    x_huo_industry_id: z.number().int().describe(
        "行业ID，取值见 x_huo_industry_drop?scene=2",
    ),
    page: z.number().int().min(1).optional(),
    rank_type: z.number().int().nullable().describe("榜单口径").optional(),
    data_cycle: z.number().int().nullable().describe("数据周期").optional(),
    min_goods_price: z.number().int().nullable().describe("商品价格下限")
        .optional(),
    max_goods_price: z.number().int().nullable().describe("商品价格上限")
        .optional(),
});

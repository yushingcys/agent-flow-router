// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/bilibili/huahuo/popular_goods_up_list inputs. */
export const zQuery = z.object({
    goods_id: z.number().int().describe("商品ID，取值见 popular_goods_list"),
    page: z.number().int().min(1).optional(),
});

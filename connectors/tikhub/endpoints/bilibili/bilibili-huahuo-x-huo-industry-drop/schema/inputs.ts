// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/bilibili/huahuo/x_huo_industry_drop inputs. */
export const zQuery = z.object({
    scene: z.number().int().describe("场景：1=UP主榜 2=商品榜").optional(),
});

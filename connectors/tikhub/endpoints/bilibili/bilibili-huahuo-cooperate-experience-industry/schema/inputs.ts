// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/bilibili/huahuo/cooperate_experience_industry inputs. */
export const zQuery = z.object({
    industry_type: z.number().int().describe(
        "行业序号：1=游戏 2=日化/小家电 3=数码家电 4=汽车 5=食饮 6=网服",
    ),
});

// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/bilibili/huahuo/popular_avid_list inputs. */
export const zQuery = z.object({
    category: z.string().describe(
        "行业名，取值见 popular_avid_category_drop，空=全部",
    ).optional(),
    page: z.number().int().min(1).optional(),
});

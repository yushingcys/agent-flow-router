// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/bilibili/huahuo/popular_up_list inputs. */
export const zQuery = z.object({
    rank_cate: z.number().int().describe(
        "榜单类型：1=成长黑马榜 2=超值优选榜 3=头部必选榜",
    ).optional(),
    tid_name: z.string().describe(
        "榜单分区名，取值见 popular_up_tid_drop，空=全部",
    ).optional(),
    page: z.number().int().min(1).optional(),
});

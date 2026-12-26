// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/bilibili/huahuo/live_upper_portrait inputs. */
export const zQuery = z.object({
    mcn_id: z.number().int().describe(
        "MCN机构ID，可从广场搜索结果或 upper_base_info 取得",
    ),
    upper_mid: z.number().int().nullable().describe("UP主UID，可选").optional(),
});

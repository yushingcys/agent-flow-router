// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/douyin/xingtu/author_commerce_seed_base_info_v1 inputs. */
export const zQuery = z.object({
    oAuthorId: z.string().describe("星图达人ID/Xingtu Author ID"),
    _range: z.string().describe("时间范围(可选)/Time Range (optional)")
        .optional(),
});

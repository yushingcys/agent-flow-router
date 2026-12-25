// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/get_post_oembed inputs. */
export const zQuery = z.object({
    url: z.string().describe(
        "Instagram帖子的完整URL/Full URL of Instagram post",
    ),
    hidecaption: z.boolean().describe(
        "是否隐藏帖子文本/Whether to hide caption",
    ).optional(),
    maxwidth: z.number().int().describe("最大宽度（像素）/Max width in pixels")
        .optional(),
});

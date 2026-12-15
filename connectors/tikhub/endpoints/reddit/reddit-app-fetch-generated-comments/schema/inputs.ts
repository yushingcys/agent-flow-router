// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/reddit/app/fetch_generated_comments inputs. */
export const zQuery = z.object({
    language: z.string().describe(
        "返回内容使用的语言，采用 IETF 语言标签；默认 en-US / Preferred response language as an IETF language tag; default: en-US",
    ).optional(),
    comment_ids: z.string().describe(
        "评论ID列表,逗号分隔,最多30条/Comment IDs comma-separated, max 30",
    ),
    need_format: z.boolean().describe(
        "是否需要清洗数据/Whether to clean and format the data",
    ).optional(),
});

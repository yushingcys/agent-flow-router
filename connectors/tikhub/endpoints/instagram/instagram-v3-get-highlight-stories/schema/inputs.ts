// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/get_highlight_stories inputs. */
export const zQuery = z.object({
    highlight_id: z.string().describe(
        "精选ID/Highlight ID (格式/format: highlight:xxx)",
    ),
    reel_ids: z.string().describe(
        "精选ID列表，逗号分隔，如不提供则仅查询highlight_id/Highlight ID list, comma separated, if not provided only query highlight_id",
    ).optional(),
    first: z.number().int().describe("每页数量/Items per page").optional(),
    last: z.number().int().describe("获取最后N条/Get last N items").optional(),
});

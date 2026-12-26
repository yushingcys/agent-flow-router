// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/threads/web/search_profiles_v2 inputs. */
export const zQuery = z.object({
    query: z.string().min(1).max(512).regex(/\S/).describe(
        "搜索关键词/Search query",
    ),
    end_cursor: z.string().max(8192).nullable().describe(
        "分页游标/Pagination cursor",
    ).optional(),
});

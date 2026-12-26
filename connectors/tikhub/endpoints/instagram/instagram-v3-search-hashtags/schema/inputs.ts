// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/search_hashtags inputs. */
export const zQuery = z.object({
    query: z.string().describe("搜索关键词/Search keyword"),
    rank_token: z.string().describe(
        "上一次搜索返回的rank_token，用于翻页/Rank token from previous search response for pagination",
    ).optional(),
});

// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/douyin/xingtu/author_tags_v1 inputs. */
export const zQuery = z.object({
    starAuthorId: z.string().describe("星图达人ID/Xingtu Author ID"),
});

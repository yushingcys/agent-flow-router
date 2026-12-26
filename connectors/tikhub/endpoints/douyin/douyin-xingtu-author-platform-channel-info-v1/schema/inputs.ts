// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/douyin/xingtu/author_platform_channel_info_v1 inputs. */
export const zQuery = z.object({
    oAuthorId: z.string().describe("星图达人ID/Xingtu Author ID"),
    platformChannel: z.string().describe("平台渠道/Platform Channel")
        .optional(),
});

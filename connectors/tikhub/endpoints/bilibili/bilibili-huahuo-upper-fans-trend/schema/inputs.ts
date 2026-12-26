// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/bilibili/huahuo/upper_fans_trend inputs. */
export const zQuery = z.object({
    upper_mid: z.number().int().describe("UP主UID"),
    query_type: z.number().int().describe("口径：1=总量 2=增量").optional(),
});

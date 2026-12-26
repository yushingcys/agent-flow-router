// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/bilibili/huahuo/upper_representative inputs. */
export const zQuery = z.object({
    upper_mid: z.number().int().describe("UP主UID"),
    type: z.number().int().describe("作品类型：1=个人作品 2=商业作品")
        .optional(),
});

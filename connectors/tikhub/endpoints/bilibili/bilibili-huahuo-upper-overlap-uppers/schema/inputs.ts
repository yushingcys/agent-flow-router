// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/bilibili/huahuo/upper_overlap_uppers inputs. */
export const zQuery = z.object({
    upper_mid: z.number().int().describe("UP主UID"),
    fans_range: z.string().describe(
        "粉丝量级档位：9=200万以上 8=100~200万 7=50~100万 6=30~50万 5=20~30万 4=10~20万 3=5~10万 2=1~5万",
    ).optional(),
    page: z.number().int().min(1).optional(),
});

// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/bilibili/huahuo/upper_archive_highlights inputs. */
export const zQuery = z.object({
    upper_mid: z.number().int().describe("UP主UID"),
    day_range: z.number().int().describe(
        "统计周期：1=近30天 2=近90天 3=近180天",
    ).optional(),
});

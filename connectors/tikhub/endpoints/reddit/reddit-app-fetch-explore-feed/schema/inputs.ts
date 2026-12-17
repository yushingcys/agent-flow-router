// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/reddit/app/fetch_explore_feed inputs. */
export const zQuery = z.object({
    language: z.string().describe(
        "返回内容使用的语言，采用 IETF 语言标签；默认 en-US / Preferred response language as an IETF language tag; default: en-US",
    ).optional(),
    sort: z.enum(["BEST", "HOT", "NEW", "TOP", "CONTROVERSIAL", "RISING"])
        .describe("排序方式/Sort method: BEST, HOT, NEW, TOP, CONTROVERSIAL")
        .optional(),
    time: z.enum(["ALL", "HOUR", "DAY", "WEEK", "MONTH", "YEAR"]).describe(
        "时间范围/Time range: ALL, HOUR, DAY, WEEK, MONTH, YEAR",
    ).optional(),
    need_format: z.boolean().describe(
        "是否需要清洗数据/Whether to clean and format the data",
    ).optional(),
});

// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/reddit/app/fetch_topic_feed inputs. */
export const zQuery = z.object({
    language: z.string().describe(
        "返回内容使用的语言，采用 IETF 语言标签；默认 en-US / Preferred response language as an IETF language tag; default: en-US",
    ).optional(),
    topic_id: z.string().describe(
        "分类ID/Topic ID (从 /fetch_explore_feed 的 topics 拿)",
    ),
    scheme_name: z.string().describe(
        "分类 scheme/Topic scheme name (默认 App 用 communities_tab_taxonomy_topics_default)",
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

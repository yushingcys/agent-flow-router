// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/bilibili/huahuo/search_upper_suggest inputs. */
export const zQuery = z.object({
    nickname_or_mids: z.string().describe(
        "昵称片段或 UP 主 UID / Creator nickname fragment or UID",
    ),
    page: z.number().int().min(1).describe(
        "页码，从 1 开始 / One-based page number",
    ).optional(),
    panel_type: z.number().int().describe(
        "行业策略面板，取值同 search_upper / Industry strategy panel; values match search_upper",
    ).optional(),
    marketing_target: z.number().int().describe(
        "营销目标，取值同 search_upper / Marketing objective; values match search_upper",
    ).optional(),
    cpm_type: z.number().int().describe(
        "CPM 流量口径：1=全部流量，2=自然流量 / CPM traffic scope: 1=all, 2=organic",
    ).optional(),
    cpm_cycle: z.number().int().describe(
        "CPM 统计周期：1=7天，2=15天，3=30天 / CPM window: 1=7, 2=15, 3=30 days",
    ).optional(),
    play_median_traffic_type: z.number().int().describe(
        "播放中位数流量口径：1=全部流量，2=自然流量 / Median-view traffic scope: 1=all, 2=organic",
    ).optional(),
    play_median_cycle: z.number().int().describe(
        "播放中位数周期：1=7天，2=15天，3=30天 / Median-view window: 1=7, 2=15, 3=30 days",
    ).optional(),
});

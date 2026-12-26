// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** POST /api/v1/bilibili/huahuo/search_live_upper inputs. */
export const zBody = z.object({
    nickname_or_mids: z.string().nullable().describe("按UP主昵称或UID搜索")
        .optional(),
    mids: z.array(z.number().int()).nullable().describe("按UID批量精确匹配")
        .optional(),
    is_brand_live: z.number().int().nullable().describe(
        "直播类型：1=内容直播 0=带货直播。两种类型可用的筛选项不同",
    ).optional(),
    gender: z.string().nullable().describe("主播性别").optional(),
    region_id: z.array(z.number().int()).nullable().describe(
        "主播常驻地域（一级）",
    ).optional(),
    second_region_id: z.array(z.number().int()).nullable().describe(
        "主播常驻地域（二级）",
    ).optional(),
    min_fans_num: z.number().int().nullable().describe("粉丝数下限").optional(),
    max_fans_num: z.number().int().nullable().describe("粉丝数上限").optional(),
    fans_gender_tag: z.array(z.string()).nullable().describe("粉丝性别标签")
        .optional(),
    fans_age_tag: z.array(z.string()).nullable().describe("粉丝年龄标签")
        .optional(),
    fans_region_tag: z.array(z.string()).nullable().describe("粉丝地域标签")
        .optional(),
    live_subarea_id: z.array(z.number().int()).nullable().describe(
        "直播分区（二级），取值见 live_area_list",
    ).optional(),
    partition_id: z.number().int().nullable().describe("投稿分区（一级）")
        .optional(),
    second_partition_id: z.array(z.number().int()).nullable().describe(
        "投稿分区（二级）",
    ).optional(),
    min_popularity: z.number().int().nullable().describe(
        "近30天场均人气峰值下限",
    ).optional(),
    max_popularity: z.number().int().nullable().describe(
        "近30天场均人气峰值上限",
    ).optional(),
    live_audience_h_avg_30d_min: z.number().int().nullable().describe(
        "近30天时均观众数下限",
    ).optional(),
    live_audience_h_avg_30d_max: z.number().int().nullable().describe(
        "近30天时均观众数上限",
    ).optional(),
    live_danmu_h_avg_30d_min: z.number().int().nullable().describe(
        "近30天时均弹幕数下限",
    ).optional(),
    live_danmu_h_avg_30d_max: z.number().int().nullable().describe(
        "近30天时均弹幕数上限",
    ).optional(),
    live_guild_id: z.array(z.number().int()).nullable().describe(
        "直播公会，取值见 live_guild_drop",
    ).optional(),
    high_potential_type: z.number().int().nullable().describe("入驻状态")
        .optional(),
    live_good_category: z.number().int().nullable().describe(
        "主营类目，0=全部，取值见 live_good_category",
    ).optional(),
    live_good_gmv: z.number().int().nullable().describe("近90天GMV档位，0=全部")
        .optional(),
    order_by: z.string().nullable().describe("排序字段").optional(),
    sort: z.string().nullable().describe("排序方向：desc 或 asc").optional(),
    page: z.number().int().min(1).nullable().describe(
        "页码，从 1 开始，每页固定 20 条",
    ).optional(),
});

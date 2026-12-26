// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** POST /api/v1/bilibili/huahuo/search_upper inputs. */
export const zBody = z.object({
    nickname_or_mids: z.string().nullable().describe(
        "按 UP 主昵称或 UID 搜索，多个关键词用英文逗号分隔 / Creator nickname or UID query; separate multiple terms with commas",
    ).optional(),
    main_search: z.string().nullable().describe(
        "按内容关键词搜索，命中稿件会随结果返回 / Content-keyword query; matched videos are included in the result",
    ).optional(),
    mids: z.array(z.union([z.number().int(), z.string()])).nullable().describe(
        "批量精确匹配的 UP 主 UID 列表 / List of creator UIDs to match exactly",
    ).optional(),
    upper_mid: z.union([z.number().int(), z.string()]).nullable().describe(
        "单个 UP 主 UID 精确筛选 / Single creator UID for an exact match",
    ).optional(),
    folder_id: z.union([z.number().int(), z.string()]).nullable().describe(
        "已保存 UP 主文件夹 ID，用于限定文件夹内搜索 / Saved-creator folder ID used to limit the search",
    ).optional(),
    marketing_target: z.number().int().nullable().describe(
        "营销目标：1=品牌曝光，2=心智种草，3=效果转化 / Marketing objective: 1=brand awareness, 2=consideration, 3=conversion",
    ).optional(),
    panel_type: z.number().int().nullable().describe(
        "行业策略面板：0=通用，1=游戏，2=美妆，3=数码，4=汽车，5=效果，6=食饮，8=网服 / Strategy panel: 0=general, 1=gaming, 2=beauty, 3=digital, 4=automotive, 5=performance, 6=food, 8=internet",
    ).optional(),
    order_by: z.string().nullable().describe(
        "排序字段，例如 fans_num、play_median、interactive_rate / Sort field, such as fans_num, play_median, or interactive_rate",
    ).optional(),
    sort: z.string().nullable().describe(
        "排序方向：desc=降序，asc=升序 / Sort direction: desc=descending, asc=ascending",
    ).optional(),
    page: z.number().int().min(1).nullable().describe(
        "页码，从 1 开始，每页返回 20 条 / One-based page number; each page returns 20 records",
    ).optional(),
    request_id: z.string().nullable().describe(
        "搜索会话标识；同组条件翻页时复用，留空则生成新值 / Search-session ID; reuse it across pages of the same filter set",
    ).optional(),
    gender: z.string().nullable().describe(
        "UP 主性别，取值见 /api/v1/bilibili/huahuo/square_static_info 返回的 gender_info / Creator gender from gender_info returned by /api/v1/bilibili/huahuo/square_static_info",
    ).optional(),
    min_fans_num: z.union([z.number().int(), z.string()]).nullable().describe(
        "粉丝数下限（含）/ Minimum follower count, inclusive",
    ).optional(),
    max_fans_num: z.union([z.number().int(), z.string()]).nullable().describe(
        "粉丝数上限（含）/ Maximum follower count, inclusive",
    ).optional(),
    region_id: z.array(z.union([z.number().int(), z.string()])).nullable()
        .describe(
            "先调用 /api/v1/bilibili/huahuo/region_drop；把选中一级地域的 value 放入此数组 / Call /api/v1/bilibili/huahuo/region_drop first, then put selected primary-region values in this array",
        ).optional(),
    second_region_id: z.array(z.union([z.number().int(), z.string()]))
        .nullable().describe(
            "先调用 /api/v1/bilibili/huahuo/region_drop；把选中一级地域 children 中的二级 value 放入此数组 / Call /api/v1/bilibili/huahuo/region_drop first, then put selected child-region values in this array",
        ).optional(),
    partition_id: z.union([z.number().int(), z.string()]).nullable().describe(
        "内容一级分区 ID，取值见 /api/v1/bilibili/huahuo/partition_drop / Primary content-category ID from /api/v1/bilibili/huahuo/partition_drop",
    ).optional(),
    second_partition_id: z.array(z.union([z.number().int(), z.string()]))
        .nullable().describe(
            "内容二级分区 ID 列表，取值见 /api/v1/bilibili/huahuo/partition_drop / Secondary content-category IDs from /api/v1/bilibili/huahuo/partition_drop",
        ).optional(),
    mcn_ids: z.array(z.union([z.number().int(), z.string()])).nullable()
        .describe(
            "MCN 机构 ID 列表，取值见 /api/v1/bilibili/huahuo/mcn_drop / MCN organization IDs from /api/v1/bilibili/huahuo/mcn_drop",
        ).optional(),
    provider_id: z.array(z.union([z.number().int(), z.string()])).nullable()
        .describe(
            "服务商 ID 列表，使用花火筛选项的可选值 / Service-provider IDs using values offered by the Huahuo filter",
        ).optional(),
    upper_types: z.array(z.union([z.number().int(), z.string()])).nullable()
        .describe(
            "账号类型：1或4=机构签约，3=个人 / Creator type: 1 or 4=MCN-affiliated, 3=independent",
        ).optional(),
    only_contract: z.number().int().nullable().describe(
        "仅看可签约账号：1=是，0=不限 / Contract-eligible filter: 1=only eligible creators, 0=all",
    ).optional(),
    is_painter_order: z.boolean().nullable().describe(
        "是否筛选画师约稿能力 / Whether to require illustration-commission capability",
    ).optional(),
    fans_age_tag: z.array(z.string()).nullable().describe(
        "粉丝年龄倾向标签，取值见 /api/v1/bilibili/huahuo/square_static_info / Audience age-affinity tags from /api/v1/bilibili/huahuo/square_static_info",
    ).optional(),
    fans_gender_tag: z.array(z.string()).nullable().describe(
        "粉丝性别倾向标签，取值见 /api/v1/bilibili/huahuo/square_static_info / Audience gender-affinity tags from /api/v1/bilibili/huahuo/square_static_info",
    ).optional(),
    fans_region_tag: z.array(z.string()).nullable().describe(
        "粉丝地域倾向标签，取值见 /api/v1/bilibili/huahuo/square_static_info / Audience region-affinity tags from /api/v1/bilibili/huahuo/square_static_info",
    ).optional(),
    fans_stick: z.number().int().nullable().describe(
        "粉丝黏性筛选值，0=不限，其他值取自静态筛选项 / Follower-loyalty filter; 0=all, otherwise use a static-option value",
    ).optional(),
    av_active: z.number().int().nullable().describe(
        "近期投稿活跃开关：1=启用，0=不限 / Recent-publishing activity switch: 1=enabled, 0=all",
    ).optional(),
    av_active_tag: z.string().nullable().describe(
        "近期投稿活跃档位，取值见 /api/v1/bilibili/huahuo/square_static_info 返回的 av_active_tag / Recent-publishing activity tier from av_active_tag returned by /api/v1/bilibili/huahuo/square_static_info",
    ).optional(),
    dmp_group_id: z.union([z.number().int(), z.string()]).nullable().describe(
        "DMP 自定义人群包 ID，取值见 /api/v1/bilibili/huahuo/dmp_pkg_list / DMP custom audience-package ID from /api/v1/bilibili/huahuo/dmp_pkg_list",
    ).optional(),
    category_dmp_group_id: z.union([z.number().int(), z.string()]).nullable()
        .describe(
            "内容类目 DMP 人群包 ID / Content-category DMP audience-package ID",
        ).optional(),
    category_dmp_label: z.string().nullable().describe(
        "内容类目 DMP 人群包展示名称 / Display label for the content-category DMP audience package",
    ).optional(),
    dmp_pkg_name: z.string().nullable().describe(
        "DMP 特殊人群包名称关键词 / DMP special-audience package name query",
    ).optional(),
    dmp_pkg_vertical_rate_gte: z.union([
        z.number().int(),
        z.number(),
        z.string(),
    ]).nullable().describe(
        "DMP 人群垂直度下限：相关视频数占总视频数比例 / Minimum DMP verticality: matching videos divided by all videos",
    ).optional(),
    dmp_pkg_vertical_rate_lte: z.union([
        z.number().int(),
        z.number(),
        z.string(),
    ]).nullable().describe(
        "DMP 人群垂直度上限：相关视频数占总视频数比例 / Maximum DMP verticality: matching videos divided by all videos",
    ).optional(),
    dmp_pkg_effect_rate_gte: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "DMP 人群影响力下限：近30天相关观众占该人群总量比例 / Minimum DMP influence: recent matching viewers divided by the audience population",
        ).optional(),
    dmp_pkg_effect_rate_lte: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "DMP 人群影响力上限：近30天相关观众占该人群总量比例 / Maximum DMP influence: recent matching viewers divided by the audience population",
        ).optional(),
    dmp_pkg_fan_rate_gte: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "DMP 人群关注度下限：粉丝中该人群占比 / Minimum DMP attention: matching audience members divided by all followers",
        ).optional(),
    dmp_pkg_fan_rate_lte: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "DMP 人群关注度上限：粉丝中该人群占比 / Maximum DMP attention: matching audience members divided by all followers",
        ).optional(),
    min_task_price: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "标准合作报价下限，单位为人民币元 / Minimum standard cooperation quote in RMB",
        ).optional(),
    max_task_price: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "标准合作报价上限，单位为人民币元 / Maximum standard cooperation quote in RMB",
        ).optional(),
    price_info: z.array(z.object({
        cooperation_type: z.union([z.number().int(), z.string()]).nullable()
            .describe(
                "合作类型：1=植入视频，2=定制视频，22=深度定制，23=播客专题定制，24=播客品牌植入，3=直发动态，4=转发动态；各类型支持的字段见 /api/v1/bilibili/huahuo/square_static_info 返回的 price_info_options.cooperation_type / Cooperation type: 1=embedded video, 2=custom video, 22=deep customization, 23=custom podcast, 24=podcast brand placement, 3=direct post, 4=re...",
            ).optional(),
        creative_skill: z.array(z.number().int()).nullable().describe(
            "深度定制的创作技能 ID：1=海外拍摄，2=硬核技术解析，3=微电影或短片，4=真人综艺挑战，5=改造或DIY，6=访谈街采，7=TVC拍摄，8=特色剪辑方法，9=其他；取值见 /api/v1/bilibili/huahuo/square_static_info 返回的 price_info_options.creative_skill / Deep-customization skill IDs 1-9; options are returned in price_info_options.creative_skill",
        ).optional(),
        include_content: z.array(z.number().int()).nullable().describe(
            "定制视频、深度定制或播客专题定制的包含内容 ID：1=授权二创或分发，2=赠送预告片，3=自定义内容；取值见 /api/v1/bilibili/huahuo/square_static_info 返回的 price_info_options.include_content / Included-content IDs 1-3; options are returned in price_info_options.include_content",
        ).optional(),
        price_min: z.union([z.number().int(), z.number(), z.string()])
            .nullable().describe(
                "该合作形式的报价下限，单位为人民币元；预设区间见 /api/v1/bilibili/huahuo/square_static_info 返回的 price_info_options.price_range / Minimum quote in RMB; presets are returned in price_info_options.price_range by /api/v1/bilibili/huahuo/square_static_info",
            ).optional(),
        price_max: z.union([z.number().int(), z.number(), z.string()])
            .nullable().describe(
                "该合作形式的报价上限，单位为人民币元；预设区间见 /api/v1/bilibili/huahuo/square_static_info 返回的 price_info_options.price_range / Maximum quote in RMB; presets are returned in price_info_options.price_range by /api/v1/bilibili/huahuo/square_static_info",
            ).optional(),
        price_right: z.array(z.string()).nullable().describe(
            "合作权益代码数组，例如 show_in_video_first_1p3、show_in_video_gte_30s、brand_over_30_percent、auth_secondary_creation、multi_cooperation_discount、give_preview、give_poster；完整取值及适用类型见 /api/v1/bilibili/huahuo/square_static_info 返回的 price_info_options.price_right，未选择或不适用时传 [] / Cooperation-right codes and applicabl...",
        ).optional(),
    })).nullable().describe(
        "合作报价筛选数组；先调用 /api/v1/bilibili/huahuo/square_static_info 并读取 price_info_options，每次搜索传一个合作类型，每项固定包含六个字段，不适用或未选择的数组传 [] / Cooperation-pricing filters from price_info_options returned by /api/v1/bilibili/huahuo/square_static_info; send one type per search, include all six fields, and use [] for unava...",
    ).optional(),
    last_7_days_set_price: z.number().int().nullable().describe(
        "近7天是否设置过报价：1=是，0=不限 / Quote-updated-in-7-days filter: 1=yes, 0=all",
    ).optional(),
    last_14_days_set_price: z.number().int().nullable().describe(
        "近14天是否设置过报价：1=是，0=不限 / Quote-updated-in-14-days filter: 1=yes, 0=all",
    ).optional(),
    last_30_days_set_price: z.number().int().nullable().describe(
        "近30天是否设置过报价：1=是，0=不限 / Quote-updated-in-30-days filter: 1=yes, 0=all",
    ).optional(),
    min_interact_rate: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "互动率下限；近180天合格原创稿件互动量除以播放量 / Minimum engagement rate for eligible original videos in the last 180 days",
        ).optional(),
    max_interact_rate: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "互动率上限；近180天合格原创稿件互动量除以播放量 / Maximum engagement rate for eligible original videos in the last 180 days",
        ).optional(),
    blue_url_ctr_gte: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "蓝链点击率下限，即蓝链点击量除以视频播放量 / Minimum blue-link CTR, blue-link clicks divided by video views",
        ).optional(),
    blue_url_ctr_lt: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "蓝链点击率上限，即蓝链点击量除以视频播放量 / Maximum blue-link CTR, blue-link clicks divided by video views",
        ).optional(),
    blue_url_click_cost_gte: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "蓝链点击成本下限，即合作及投流花费除以蓝链点击量 / Minimum blue-link click cost, cooperation and promotion spend divided by clicks",
        ).optional(),
    blue_url_click_cost_lt: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "蓝链点击成本上限，即合作及投流花费除以蓝链点击量 / Maximum blue-link click cost, cooperation and promotion spend divided by clicks",
        ).optional(),
    min_play_median: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "播放量中位数下限；统计近180天且发布满7天的合格原创稿件 / Minimum median views for eligible original videos published at least seven days ago",
        ).optional(),
    max_play_median: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "播放量中位数上限；统计近180天且发布满7天的合格原创稿件 / Maximum median views for eligible original videos published at least seven days ago",
        ).optional(),
    play_median_traffic_type: z.number().int().nullable().describe(
        "播放中位数流量口径：1=全部流量，2=自然流量 / Median-view traffic scope: 1=all traffic, 2=organic traffic",
    ).optional(),
    play_median_cycle: z.number().int().nullable().describe(
        "播放中位数统计周期：1=7天，2=15天，3=30天 / Median-view window: 1=7 days, 2=15 days, 3=30 days",
    ).optional(),
    min_cpm: z.union([z.number().int(), z.number(), z.string()]).nullable()
        .describe(
            "CPM 下限，即花费除以播放量再乘1000 / Minimum CPM, calculated as spend divided by views times 1,000",
        ).optional(),
    max_cpm: z.union([z.number().int(), z.number(), z.string()]).nullable()
        .describe(
            "CPM 上限，即花费除以播放量再乘1000 / Maximum CPM, calculated as spend divided by views times 1,000",
        ).optional(),
    cpm_type: z.number().int().nullable().describe(
        "CPM 流量口径：1=全部流量，2=自然流量 / CPM traffic scope: 1=all traffic, 2=organic traffic",
    ).optional(),
    cpm_cycle: z.number().int().nullable().describe(
        "CPM 统计周期：1=7天，2=15天，3=30天 / CPM window: 1=7 days, 2=15 days, 3=30 days",
    ).optional(),
    min_cpc: z.union([z.number().int(), z.number(), z.string()]).nullable()
        .describe(
            "CPC 下限，即花费除以组件点击次数 / Minimum CPC, calculated as spend divided by component clicks",
        ).optional(),
    max_cpc: z.union([z.number().int(), z.number(), z.string()]).nullable()
        .describe(
            "CPC 上限，即花费除以组件点击次数 / Maximum CPC, calculated as spend divided by component clicks",
        ).optional(),
    cpc_traffic_type: z.number().int().nullable().describe(
        "CPC 流量口径：1=全部流量，2=自然流量 / CPC traffic scope: 1=all traffic, 2=organic traffic",
    ).optional(),
    cpc_cycle: z.number().int().nullable().describe(
        "CPC 统计周期：1=7天，2=15天，3=30天 / CPC window: 1=7 days, 2=15 days, 3=30 days",
    ).optional(),
    cpe_gte: z.union([z.number().int(), z.number(), z.string()]).nullable()
        .describe(
            "CPE 下限，即花费除以有效互动次数 / Minimum CPE, calculated as spend divided by valid engagements",
        ).optional(),
    cpe_lt: z.union([z.number().int(), z.number(), z.string()]).nullable()
        .describe(
            "CPE 上限，即花费除以有效互动次数 / Maximum CPE, calculated as spend divided by valid engagements",
        ).optional(),
    cpe_traffic_type: z.number().int().nullable().describe(
        "CPE 流量口径：1=全部流量，2=自然流量 / CPE traffic scope: 1=all traffic, 2=organic traffic",
    ).optional(),
    cpe_cycle: z.number().int().nullable().describe(
        "CPE 统计周期：1=7天，3=30天 / CPE window: 1=7 days, 3=30 days",
    ).optional(),
    draft_duration: z.union([z.number().int(), z.string()]).nullable().describe(
        "主流视频时长：1=0-30秒，2=30-60秒，3=1-3分，4=3-5分，5=5-10分，6=10分以上 / Dominant video duration bucket from under 30 seconds to over 10 minutes",
    ).optional(),
    min_avid_cnt: z.union([z.number().int(), z.string()]).nullable().describe(
        "近90天有效原创稿件数下限 / Minimum eligible original-video count in the last 90 days",
    ).optional(),
    max_avid_cnt: z.union([z.number().int(), z.string()]).nullable().describe(
        "近90天有效原创稿件数上限 / Maximum eligible original-video count in the last 90 days",
    ).optional(),
    min_hot_avid_rate: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "近90天爆款稿件占比下限 / Minimum viral-video ratio in the last 90 days",
        ).optional(),
    max_hot_avid_rate: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "近90天爆款稿件占比上限 / Maximum viral-video ratio in the last 90 days",
        ).optional(),
    half_min_hot_avid_cnt: z.union([z.number().int(), z.string()]).nullable()
        .describe(
            "近半年爆款稿件数下限 / Minimum viral-video count in the last six months",
        ).optional(),
    half_max_hot_avid_cnt: z.union([z.number().int(), z.string()]).nullable()
        .describe(
            "近半年爆款稿件数上限 / Maximum viral-video count in the last six months",
        ).optional(),
    entry_cost_min: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "近一年相关合作的进店成本下限 / Minimum store-entry cost for relevant cooperation in the last year",
        ).optional(),
    entry_cost_max: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "近一年相关合作的进店成本上限 / Maximum store-entry cost for relevant cooperation in the last year",
        ).optional(),
    av_honor: z.object({
        honor_type: z.array(z.string()).nullable().describe(
            "荣誉类型数组，可多选：HOT=热门、MZBK=每周必看、QZPHB=全站排行榜 / Multi-select honor types: HOT, MZBK, and QZPHB",
        ).optional(),
        time_period: z.number().int().nullable().describe(
            "统计周期：0=不限，30/90/180=近对应天数 / Time period: 0=all, or the most recent 30, 90, or 180 days",
        ).optional(),
        honor_count: z.number().int().nullable().describe(
            "获奖次数：0=不限，1=1次，2=2次，3=3次及以上 / Honor count: 0=all, 1=once, 2=twice, 3=three or more",
        ).optional(),
    }).nullable().describe(
        "稿件荣誉没有独立选项接口，取值见 search_upper 文档；honor_type 始终为可多选数组 / Video honors have no separate options endpoint; use the search_upper documentation and always send honor_type as an array",
    ).optional(),
    cooperate_experience_industry_ids: z.array(
        z.union([z.number().int(), z.string()]),
    ).nullable().describe(
        "非通用行业面板先调用 /api/v1/bilibili/huahuo/cooperate_experience_industry，再把选中行业 ID 放入此数组；通用面板不使用此字段 / For non-general panels, call /api/v1/bilibili/huahuo/cooperate_experience_industry first and put selected IDs here; unused by the general panel",
    ).optional(),
    cooperate_experience_type: z.union([z.number().int(), z.string()])
        .nullable().describe(
            "非通用行业策略面板的合作经验类型：1=有当前行业经验，2=当前行业经验丰富，3=无当前行业经验，4=有其他行业经验；选择行业时仅使用1或2，通用面板改用 spark_tag / Experience type for non-general strategy panels: 1=experienced, 2=extensive, 3=none in current industry, 4=experience in other industries; use 1 or 2 with selected industries, while the general panel uses spa...",
        ).optional(),
    special_tags: z.array(z.string()).nullable().describe(
        "特色标签列表，取值见 /api/v1/bilibili/huahuo/square_static_info / Feature-tag values from /api/v1/bilibili/huahuo/square_static_info",
    ).optional(),
    spark_tag: z.array(z.string()).nullable().describe(
        "花火能力标签；通用面板合作次数使用 cooperate=有合作经验或 coo_frequent=合作经验丰富，并与 /api/v1/bilibili/huahuo/square_static_info 返回的行业树字段配合使用 / Huahuo capability tags; general-panel cooperation count uses cooperate or coo_frequent together with industry-tree values from /api/v1/bilibili/huahuo/square_static_info",
    ).optional(),
    square_tag_in: z.array(z.string()).nullable().describe(
        "广场场景标签，例如 ad_partner_experienced / Marketplace scenario tags such as ad_partner_experienced",
    ).optional(),
    label_array: z.array(z.array(z.union([z.number().int(), z.string()])))
        .nullable().describe(
            "先调用 /api/v1/bilibili/huahuo/upper_label_tree；把内容类型分组中所有已选节点的 value 放入同一个内层数组 / Call /api/v1/bilibili/huahuo/upper_label_tree first, then put all selected content-type values in one inner array",
        ).optional(),
    bdata_tag_lv5: z.array(z.any()).nullable().describe(
        "B站五级内容标签筛选值列表 / Bilibili level-five content-tag filter values",
    ).optional(),
    huahuo_first_industry_ids: z.array(z.union([z.number().int(), z.string()]))
        .nullable().describe(
            "通用面板先调用 /api/v1/bilibili/huahuo/square_static_info；把 industry_tree 选中路径的一级 ID 放入此数组 / For the general panel, call /api/v1/bilibili/huahuo/square_static_info and put selected primary industry_tree IDs here",
        ).optional(),
    huahuo_second_industry_ids: z.array(z.union([z.number().int(), z.string()]))
        .nullable().describe(
            "通用面板先调用 /api/v1/bilibili/huahuo/square_static_info；把 industry_tree 选中路径的二级 ID 放入此数组 / For the general panel, call /api/v1/bilibili/huahuo/square_static_info and put selected secondary industry_tree IDs here",
        ).optional(),
    huahuo_third_industry_ids: z.array(z.union([z.number().int(), z.string()]))
        .nullable().describe(
            "通用面板先调用 /api/v1/bilibili/huahuo/square_static_info；把 industry_tree 选中路径的三级 ID 放入此数组 / For the general panel, call /api/v1/bilibili/huahuo/square_static_info and put selected tertiary industry_tree IDs here",
        ).optional(),
    goods_permission: z.number().int().nullable().describe(
        "带货权限筛选：1=有权限，0=不限 / Commerce permission filter: 1=required, 0=all",
    ).optional(),
    goods_up_levels: z.array(z.union([z.number().int(), z.string()])).nullable()
        .describe("带货 UP 主等级列表 / Commerce-creator level values")
        .optional(),
    goods_category_first_ids: z.array(z.union([z.number().int(), z.string()]))
        .nullable().describe(
            "带货一级类目 ID 列表，取值见 /api/v1/bilibili/huahuo/effect_goods_drop / Primary commerce-category IDs from /api/v1/bilibili/huahuo/effect_goods_drop",
        ).optional(),
    goods_category_second_ids: z.array(z.union([z.number().int(), z.string()]))
        .nullable().describe(
            "带货二级类目 ID 列表，取值见 /api/v1/bilibili/huahuo/effect_goods_drop / Secondary commerce-category IDs from /api/v1/bilibili/huahuo/effect_goods_drop",
        ).optional(),
    goods_gpm_min: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "近30天 GPM 下限，即每千次带货视频播放产生的支付 GMV / Minimum 30-day GPM, paid GMV per 1,000 commerce-video views",
        ).optional(),
    goods_gpm_max: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "近30天 GPM 上限，即每千次带货视频播放产生的支付 GMV / Maximum 30-day GPM, paid GMV per 1,000 commerce-video views",
        ).optional(),
    goods_ctr_min: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "带货组件点击率下限，即组件点击数除以曝光数 / Minimum commerce-component CTR, clicks divided by impressions",
        ).optional(),
    goods_ctr_max: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "带货组件点击率上限，即组件点击数除以曝光数 / Maximum commerce-component CTR, clicks divided by impressions",
        ).optional(),
    goods_ctr_type: z.number().int().nullable().describe(
        "带货点击率组件口径：1=全部组件，2=评论区组件 / Commerce CTR component scope: 1=all components, 2=comment component",
    ).optional(),
    goods_avg_price_min: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "近30天商品平均价格下限，单位为人民币元 / Minimum average product price in the last 30 days, in RMB",
        ).optional(),
    goods_avg_price_max: z.union([z.number().int(), z.number(), z.string()])
        .nullable().describe(
            "近30天商品平均价格上限，单位为人民币元 / Maximum average product price in the last 30 days, in RMB",
        ).optional(),
    goods_is_high_video_play_permeate: z.union([z.number().int(), z.string()])
        .nullable().describe(
            "高视频播放渗透筛选，近30天播放用户占粉丝数比例居前20% / High video-view penetration filter, top 20% by recent viewers per follower",
        ).optional(),
    goods_is_high_fans_play_permeate: z.union([z.number().int(), z.string()])
        .nullable().describe(
            "高粉丝播放渗透筛选 / High follower-view penetration filter",
        ).optional(),
    is_boosting: z.number().int().nullable().describe(
        "是否筛选内容加热中的 UP 主：1=是，0=不限 / Boosting-status filter: 1=currently boosting, 0=all",
    ).optional(),
    is_treasure_up: z.union([z.number().int(), z.string()]).nullable().describe(
        "是否筛选宝藏 UP 主 / Whether to filter for treasure creators",
    ).optional(),
    is_timely_response: z.union([z.number().int(), z.string()]).nullable()
        .describe(
            "是否筛选及时响应的 UP 主 / Whether to require timely-response creators",
        ).optional(),
    is_new_enter: z.union([z.number().int(), z.string()]).nullable().describe(
        "是否筛选新入驻 UP 主 / Whether to filter for newly onboarded creators",
    ).optional(),
    custom_video_pricing_set: z.union([z.number().int(), z.string()]).nullable()
        .describe(
            "是否已设置定制视频报价 / Whether custom-video pricing has been configured",
        ).optional(),
    is_x_plan_better_up: z.union([z.number().int(), z.string()]).nullable()
        .describe(
            "是否筛选 X 计划优选 UP 主 / Whether to filter for X Plan preferred creators",
        ).optional(),
    high_potential_type: z.number().int().nullable().describe(
        "高潜类型：0=全部，1=已入驻，2=未入驻 / High-potential type: 0=all, 1=onboarded, 2=not onboarded",
    ).optional(),
});

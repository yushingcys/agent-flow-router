// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/douyin/xingtu/search_kol_v2 inputs. */
export const zQuery = z.object({
    keyword: z.string().describe("关键词/Keyword"),
    followerRange: z.string().describe(
        "粉丝范围(可选)/Follower Range (optional), 例如 10-100 表示10万-100万粉丝",
    ).optional(),
    contentTag: z.string().describe(
        "内容标签(可选)/Content Tag (optional), 星图一级或二级中文分类标签，多个用英文逗号分隔，例如 美妆 或 美妆,穿搭",
    ).optional(),
    page: z.string().describe("页码(可选)/Page (optional)").optional(),
    sort: z.string().describe("排序方式(可选)/Sort order (optional)")
        .optional(),
    searchType: z.string().describe("搜索类型(可选)/Search type (optional)")
        .optional(),
    marketingTarget: z.string().describe(
        "营销目标(可选)/Marketing target (optional)",
    ).optional(),
    industry: z.string().describe("所属行业(可选)/Industry (optional)")
        .optional(),
    isSuperstar: z.string().describe(
        "是否明星(可选)/Whether superstar (optional)",
    ).optional(),
    kolPriceType: z.string().describe(
        "报价类型(可选)/KOL price type (optional)",
    ).optional(),
    kolPriceRange: z.string().describe(
        "报价区间(可选)/KOL price range (optional)",
    ).optional(),
    contentTheme: z.string().describe("内容主题(可选)/Content theme (optional)")
        .optional(),
    personaTag: z.string().describe("人设标签(可选)/Persona tag (optional)")
        .optional(),
    gender: z.string().describe("达人性别(可选)/Author gender (optional)")
        .optional(),
    location: z.string().describe("达人地域(可选)/Author location (optional)")
        .optional(),
    tonalityTag: z.string().describe(
        "内容调性标签(可选)/Tonality tag (optional)",
    ).optional(),
    connectedUserRange: z.string().describe(
        "连接人数区间(可选)/Connected user range (optional)",
    ).optional(),
    audienceImage: z.string().describe(
        "观众画像筛选(可选)/Audience image (optional)",
    ).optional(),
    fansImage: z.string().describe("粉丝画像筛选(可选)/Fans image (optional)")
        .optional(),
    expectedPlayRange: z.string().describe(
        "预期播放区间(可选)/Expected play range (optional)",
    ).optional(),
    expectedCpmRange: z.string().describe(
        "预期CPM区间(可选)/Expected CPM range (optional)",
    ).optional(),
    expectedCpeRange: z.string().describe(
        "预期CPE区间(可选)/Expected CPE range (optional)",
    ).optional(),
    interactionRateRange: z.string().describe(
        "互动率区间(可选)/Interaction rate range (optional)",
    ).optional(),
    completionRateRange: z.string().describe(
        "完播率区间(可选)/Completion rate range (optional)",
    ).optional(),
    viralRateRange: z.string().describe(
        "爆款率区间(可选)/Viral rate range (optional)",
    ).optional(),
    progressTaskRange: z.string().describe(
        "在途任务数区间(可选)/In-progress task range (optional)",
    ).optional(),
    isCuratedAuthor: z.string().describe(
        "是否精选达人(可选)/Whether curated author (optional)",
    ).optional(),
    authorList: z.string().describe(
        "指定达人列表(可选)/Specific author list (optional)",
    ).optional(),
});

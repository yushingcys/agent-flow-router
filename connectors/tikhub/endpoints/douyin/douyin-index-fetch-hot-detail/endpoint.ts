// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get hot topic detail",
        summary: "Get hot topic detail",
        description:
            "### Purpose:\n- Get full analysis of a single hot topic; one request covers every module\n  of the hot topic detail page\n### Parameters:\n- topic_name: Hot topic name, obtained from fetch_current_hot_topic results\n### Return:\n- trend_item: Hot index trend (index value per timestamp)\n- content_item: Hot content list (video title, url, cover, author, digg/comment counts)\n- play_rank_author_item: Related creators ranked by play count\n- digg_rank_author_item: Related creators ranked by digg count\n- fans_rank_author_item: Related creators ranked by fans count\n- comment_rank_author_item: Related creators ranked by comment count\n- portrait: Audience portrait with four dimensions - province, city, gender, age;\n    each label value is a percentage in decimal form",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_hot_detail_api_v1_douyin_index_fetch_hot_detail_get",
        categories: ["douyin"],
    },
    request: { method: "GET", path: "/api/v1/douyin/index/fetch_hot_detail" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

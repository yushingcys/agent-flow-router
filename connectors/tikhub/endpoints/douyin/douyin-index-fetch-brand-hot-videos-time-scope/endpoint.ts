// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Brand hot videos time scope",
        summary: "Brand hot videos time scope",
        description:
            "### Purpose:\n- Get the queryable time scope for the brand hot videos feature\n- Used to determine valid date boundaries before calling other brand endpoints\n### Parameters:\n- None\n### Return:\n- Time scope info (start/end dates, period units, etc.)",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_brand_hot_videos_time_scope_api_v1_douyin_index_fetch_brand_hot_videos_time_scope_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_brand_hot_videos_time_scope",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

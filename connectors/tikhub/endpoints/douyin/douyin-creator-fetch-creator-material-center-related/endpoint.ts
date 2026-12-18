// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Creator: 获取话题/热点相关视频/Get topic or hot spot related videos",
        summary: "获取话题/热点相关视频/Get topic or hot spot related videos",
        description:
            "### Purpose:\n- Get related videos for a topic/hot spot/prop/music item in Douyin creator material center\n- Retrieve query_id from upstream billboard endpoints first, then call this API to fetch related videos\n### Parameters:\n- query_id: Query ID (topic_id / hot_id obtained from billboard endpoints)\n- billboard_type: Billboard type\n    - 2: Hot spot\n    - 3: Topic\n    - 4: Props\n    - 5: Music\n- limit: Items per page (default 20, range 1-100)\n- offset: Offset (starting position for pagination)\n### Return:\n- Related videos list data for the given query_id",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Creator-API/fetch_creator_material_center_related_api_v1_douyin_creator_fetch_creator_material_center_related_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/creator/fetch_creator_material_center_related",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

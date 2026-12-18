// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Get single video data V2",
        summary: "Get single video data V2",
        description:
            "### Purpose:\n- Get single video data V2, if this interface fails, please use the `/fetch_one_video` interface, or use the APP interface.\n### Parameters:\n- aweme_id: Video id\n### Return:\n- Video data\n\n- 作品已删除、权限受限等不可用结果仍返回 HTTP 200，保留 `filter_detail`，并正常计费。\n- Unavailable video results (including deleted or restricted videos) return HTTP 200 with `filter_detail` and are charged normally.",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_one_video_v2_api_v1_douyin_web_fetch_one_video_v2_get",
        categories: ["douyin"],
    },
    request: { method: "GET", path: "/api/v1/douyin/web/fetch_one_video_v2" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

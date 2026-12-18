// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Get single video data by sharing link",
        summary: "Get single video data by sharing link",
        description:
            "### Purpose:\n- Get single video data by sharing link (Essentially implemented based on the `/fetch_one_video` interface, it is recommended to obtain the video ID by yourself to improve the interface response speed)\n- The returned video quality is higher than the APP interface, but the response fields are not as many as the APP interface.\n### Parameters:\n- share_url: Share link\n### Return:\n- Video data\n\n- 作品已删除、权限受限等不可用结果仍返回 HTTP 200，保留 `filter_detail`，并正常计费。\n- Unavailable video results (including deleted or restricted videos) return HTTP 200 with `filter_detail` and are charged normally.",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_one_video_by_share_url_api_v1_douyin_web_fetch_one_video_by_share_url_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/web/fetch_one_video_by_share_url",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

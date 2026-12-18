// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Web: Get single video data V3",
        summary: "Get single video data V3",
        description:
            "### Purpose:\n- Get single video data V3\n### Parameters:\n- url: Video URL\n### Return:\n- Video data V3",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Web-API/fetch_one_video_v3_api_v1_bilibili_web_fetch_one_video_v3_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/web/fetch_one_video_v3" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

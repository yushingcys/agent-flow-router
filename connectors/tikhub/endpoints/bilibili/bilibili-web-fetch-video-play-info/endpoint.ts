// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Web: Get single video play info",
        summary: "Get single video play info",
        description:
            "### Purpose:\n- Get single video play info\n### Parameters:\n- url: Video URL\n### Return:\n- Video data",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Web-API/fetch_video_play_info_api_v1_bilibili_web_fetch_video_play_info_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/web/fetch_video_play_info",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

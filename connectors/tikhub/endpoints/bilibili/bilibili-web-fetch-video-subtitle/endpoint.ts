// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Web: Get video subtitle info",
        summary: "Get video subtitle info",
        description:
            "### Purpose:\n- Get video subtitle info\n### Parameters:\n- a_id: Video id\n- c_id: Video cid\n### Return:\n- Video subtitle info",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Web-API/fetch_video_subtitle_api_v1_bilibili_web_fetch_video_subtitle_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/web/fetch_video_subtitle",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

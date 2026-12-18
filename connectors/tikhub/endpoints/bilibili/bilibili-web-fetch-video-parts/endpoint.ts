// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Web: Get Video Parts By bvid",
        summary: "Get Video Parts By bvid",
        description:
            "### Purpose:\n- Get Video Parts By bvid\n### Parameters:\n- bv_id: Video id\n### Return:\n- Video Parts",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Web-API/fetch_one_video_api_v1_bilibili_web_fetch_video_parts_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/web/fetch_video_parts" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Web: Get single video data V2",
        summary: "Get single video data V2",
        description:
            "### Purpose:\n- Get single video data V2\n### Parameters:\n- a_id: Video id\n- c_id: Video cid\n### Return:\n- Video data V2",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Web-API/fetch_one_video_v2_api_v1_bilibili_web_fetch_one_video_v2_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/web/fetch_one_video_v2" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});

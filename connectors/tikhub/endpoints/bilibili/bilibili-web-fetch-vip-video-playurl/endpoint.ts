// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Web: Get VIP video playurl",
        summary: "Get VIP video playurl",
        description:
            "### Purpose:\n- Get VIP video playurl\n### Parameters:\n- bv_id: Video id\n- cid: Video cid\n- cookie: VIP User Cookie\n### Return:\n- VIP video playurl",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Web-API/fetch_vip_video_playurl_api_v1_bilibili_web_fetch_vip_video_playurl_post",
        categories: ["bilibili"],
    },
    request: {
        method: "POST",
        path: "/api/v1/bilibili/web/fetch_vip_video_playurl",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili App: Get video comments",
        summary: "Get video comments",
        description:
            "### Purpose:\n- Get video comments\n### Parameters:\n- av_id: AV ID (choose one of av_id or bv_id)\n- bv_id: BV ID (choose one of av_id or bv_id)\n- mode: Sort mode (3=hot, 2=time)\n- next_offset: Pagination cursor\n### Return:\n- Comments data",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-App-API/fetch_video_comments_api_v1_bilibili_app_fetch_video_comments_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/app/fetch_video_comments",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

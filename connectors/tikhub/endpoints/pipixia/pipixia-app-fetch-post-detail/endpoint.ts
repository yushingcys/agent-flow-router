// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub PiPiXia App: Get single video data",
        summary: "Get single video data",
        description:
            "### Purpose:\n- Get single video data, support photo, video, etc.\n### Parameters:\n- cell_id: AKA video id, can be obtained from the share link.\n- cell_type: Video type, 1 for video, keep the default value for other types.\n### Return:\n- Video data",
        docsUrl:
            "https://api.tikhub.io/#/PiPiXia-App-API/fetch_post_detail_api_v1_pipixia_app_fetch_post_detail_get",
        categories: ["pipixia"],
    },
    request: { method: "GET", path: "/api/v1/pipixia/app/fetch_post_detail" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

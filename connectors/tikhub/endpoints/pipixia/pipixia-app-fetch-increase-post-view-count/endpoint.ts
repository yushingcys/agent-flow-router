// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub PiPiXia App: Increase post view count",
        summary: "Increase post view count",
        description:
            "### Purpose:\n- Increase post view count.\n### Parameters:\n- cell_id: AKA video id, can be obtained from the share link.\n- cell_type: Video type, 1 for video, keep the default value for other types.\n### Return:\n- Execution result",
        docsUrl:
            "https://api.tikhub.io/#/PiPiXia-App-API/fetch_increase_post_view_count_api_v1_pipixia_app_fetch_increase_post_view_count_get",
        categories: ["pipixia"],
    },
    request: {
        method: "GET",
        path: "/api/v1/pipixia/app/fetch_increase_post_view_count",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub PiPiXia App: Get hashtag detail",
        summary: "Get hashtag detail",
        description:
            "### Purpose:\n- Get hashtag detail data.\n### Parameters:\n- hashtag_id: AKA hashtag id, can be obtained from the share link.\n### Return:\n- Hashtag detail data",
        docsUrl:
            "https://api.tikhub.io/#/PiPiXia-App-API/fetch_hashtag_detail_api_v1_pipixia_app_fetch_hashtag_detail_get",
        categories: ["pipixia"],
    },
    request: {
        method: "GET",
        path: "/api/v1/pipixia/app/fetch_hashtag_detail",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

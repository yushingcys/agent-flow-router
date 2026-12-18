// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub PiPiXia App: Get hot search board detail",
        summary: "Get hot search board detail",
        description:
            "### Purpose:\n- Get hot search board detail data.\n### Parameters:\n- block_type: Board type, can be obtained from the `/fetch_hot_search_board_list` interface.\n### Return:\n- Hot search board detail data",
        docsUrl:
            "https://api.tikhub.io/#/PiPiXia-App-API/fetch_hot_search_board_detail_api_v1_pipixia_app_fetch_hot_search_board_detail_get",
        categories: ["pipixia"],
    },
    request: {
        method: "GET",
        path: "/api/v1/pipixia/app/fetch_hot_search_board_detail",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

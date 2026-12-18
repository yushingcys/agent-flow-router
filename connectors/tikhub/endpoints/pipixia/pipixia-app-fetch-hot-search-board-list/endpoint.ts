// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub PiPiXia App: Get hot search board list",
        summary: "Get hot search board list",
        description:
            "### Purpose:\n- Get hot search board list data.\n### Return:\n- Hot search board list data",
        docsUrl:
            "https://api.tikhub.io/#/PiPiXia-App-API/fetch_hot_search_board_list_api_v1_pipixia_app_fetch_hot_search_board_list_get",
        categories: ["pipixia"],
    },
    request: {
        method: "GET",
        path: "/api/v1/pipixia/app/fetch_hot_search_board_list",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

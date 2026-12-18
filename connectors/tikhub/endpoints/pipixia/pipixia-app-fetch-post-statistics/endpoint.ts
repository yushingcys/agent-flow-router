// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub PiPiXia App: Get post statistics",
        summary: "Get post statistics",
        description:
            "### Purpose:\n- Get the statistics of a single post, such as the number of likes, comments, reposts, etc.\n### Parameters:\n- cell_id: AKA video id, can be obtained from the share link.\n### Return:\n- Post statistics",
        docsUrl:
            "https://api.tikhub.io/#/PiPiXia-App-API/fetch_post_statistics_api_v1_pipixia_app_fetch_post_statistics_get",
        categories: ["pipixia"],
    },
    request: {
        method: "GET",
        path: "/api/v1/pipixia/app/fetch_post_statistics",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

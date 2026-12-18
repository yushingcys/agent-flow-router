// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub PiPiXia App: Get post comment list",
        summary: "Get post comment list",
        description:
            "### Purpose:\n- Get the comment list of a post.\n### Parameters:\n- cell_id: AKA video id, can be obtained from the share link.\n- cell_type: Video type, 1 for video, keep the default value for other types.\n- offset: Page cursor, default is 0, get the corresponding value from the `offset` Key in the previous page.\n### Return:\n- Post comment list",
        docsUrl:
            "https://api.tikhub.io/#/PiPiXia-App-API/fetch_post_comment_list_api_v1_pipixia_app_fetch_post_comment_list_get",
        categories: ["pipixia"],
    },
    request: {
        method: "GET",
        path: "/api/v1/pipixia/app/fetch_post_comment_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

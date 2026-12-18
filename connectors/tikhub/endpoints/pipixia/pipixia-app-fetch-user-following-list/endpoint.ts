// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub PiPiXia App: Get user following list",
        summary: "Get user following list",
        description:
            "### Purpose:\n- Get user's following list.\n### Parameters:\n- user_id: AKA user id, can be obtained from the share link.\n- cursor: Page cursor, default is 0, get the corresponding value from the `loadmore_cursor` Key in the previous page.\n### Return:\n- User following list",
        docsUrl:
            "https://api.tikhub.io/#/PiPiXia-App-API/fetch_user_following_list_api_v1_pipixia_app_fetch_user_following_list_get",
        categories: ["pipixia"],
    },
    request: {
        method: "GET",
        path: "/api/v1/pipixia/app/fetch_user_following_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

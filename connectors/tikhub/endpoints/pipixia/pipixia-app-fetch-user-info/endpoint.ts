// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub PiPiXia App: Get user information",
        summary: "Get user information",
        description:
            "### Purpose:\n- Get user information, such as nickname and avatar.\n### Parameters:\n- user_id: AKA user id, can be obtained from the share link.\n### Return:\n- User information",
        docsUrl:
            "https://api.tikhub.io/#/PiPiXia-App-API/fetch_user_info_api_v1_pipixia_app_fetch_user_info_get",
        categories: ["pipixia"],
    },
    request: { method: "GET", path: "/api/v1/pipixia/app/fetch_user_info" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

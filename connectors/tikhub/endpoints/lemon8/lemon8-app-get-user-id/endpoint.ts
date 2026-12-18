// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Lemon8 App: Get user ID through sharing link",
        summary: "Get user ID through sharing link",
        description:
            "### Purpose:\n- Get user ID through sharing link\n### Parameters:\n- share_text: Share link, supports long links and short links, can be obtained and copied from the share button on the web and APP.\n### Return:\n- User ID",
        docsUrl:
            "https://api.tikhub.io/#/Lemon8-App-API/get_user_id_api_v1_lemon8_app_get_user_id_get",
        categories: ["lemon8"],
    },
    request: { method: "GET", path: "/api/v1/lemon8/app/get_user_id" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

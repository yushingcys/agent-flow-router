// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Lemon8 App: Get user IDs in batch through sharing links",
        summary: "Get user IDs in batch through sharing links",
        description:
            "### Purpose:\n- Get user IDs in batch through sharing links, up to 10 at a time\n### Parameters:\n- share_texts: Share links list, supports long links and short links, can be obtained and copied from the share button on the web and APP.\n### Return:\n- User IDs list",
        docsUrl:
            "https://api.tikhub.io/#/Lemon8-App-API/get_user_ids_api_v1_lemon8_app_get_user_ids_post",
        categories: ["lemon8"],
    },
    request: { method: "POST", path: "/api/v1/lemon8/app/get_user_ids" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

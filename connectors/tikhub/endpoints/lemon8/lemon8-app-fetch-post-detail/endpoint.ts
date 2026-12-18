// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Lemon8 App: Get information of specified post",
        summary: "Get information of specified post",
        description:
            "### Purpose:\n- Get information of specified post\n### Parameters:\n- item_id: Post ID, can be obtained from the interface `/lemon8/app/get_item_id`\n### Return:\n- Post information",
        docsUrl:
            "https://api.tikhub.io/#/Lemon8-App-API/fetch_post_detail_api_v1_lemon8_app_fetch_post_detail_get",
        categories: ["lemon8"],
    },
    request: { method: "GET", path: "/api/v1/lemon8/app/fetch_post_detail" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Lemon8 App: Get comments list of specified post",
        summary: "Get comments list of specified post",
        description:
            "### Purpose:\n- Get comments list of specified post\n### Parameters:\n- group_id: Post's group_id, can be obtained from the interface `/lemon8/app/fetch_post_detail`\n- item_id: Post's item_id, can be obtained from the interface `/lemon8/app/fetch_post_detail` or `/lemon8/app/get_item_id`\n- media_id: Post's media_id, can be obtained from the interface `/lemon8/app/fetch_post_detail`\n- offset: Pagination parameter, can be obtained from the return result of the last request. It is empty for the first request, and the offset returned by the last request is used for subsequent requests.\n### Return:\n- Comments list",
        docsUrl:
            "https://api.tikhub.io/#/Lemon8-App-API/fetch_post_comment_list_api_v1_lemon8_app_fetch_post_comment_list_get",
        categories: ["lemon8"],
    },
    request: {
        method: "GET",
        path: "/api/v1/lemon8/app/fetch_post_comment_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

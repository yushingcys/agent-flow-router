// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Lemon8 App: Get topic post list",
        summary: "Get topic post list",
        description:
            "### Purpose:\n- Get topic post list\n### Parameters:\n- category: Topic category ID, can be obtained from the interface `/lemon8/app/fetch_topic_info`\n- max_behot_time: Pagination parameter, can be obtained from the return result of the last request. It is empty for the first request, and the max_behot_time returned by the last request is used for subsequent requests.\n- category_parameter: Category parameter ID, can be obtained from the interface `/lemon8/app/fetch_topic_info`\n- hashtag_name: Hashtag name, can be obtained from the interface `/lemon8/app/fetch_topic_info`\n- sort_type: Sort type, 0 for default sort, currently only support default sort, please do not pass other values.\n### Return:\n- Post list",
        docsUrl:
            "https://api.tikhub.io/#/Lemon8-App-API/fetch_topic_post_list_api_v1_lemon8_app_fetch_topic_post_list_get",
        categories: ["lemon8"],
    },
    request: {
        method: "GET",
        path: "/api/v1/lemon8/app/fetch_topic_post_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Lemon8 App: Get topic information",
        summary: "Get topic information",
        description:
            "### Purpose:\n- Get topic information\n### Parameters:\n- forum_id: Topic ID, can be obtained from the following interfaces\n    - Get information of specified post: `/lemon8/app/fetch_post_detail`\n    - Get Editor's Picks of discover page: `/lemon8/app/fetch_discover_tab_information_tabs`\n    - Search Hashtag through interface: `/lemon8/app/fetch_search?search_tab=hashtag&keyword=lemon8`\n### Return:\n- Topic information",
        docsUrl:
            "https://api.tikhub.io/#/Lemon8-App-API/fetch_topic_info_api_v1_lemon8_app_fetch_topic_info_get",
        categories: ["lemon8"],
    },
    request: { method: "GET", path: "/api/v1/lemon8/app/fetch_topic_info" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Toutiao App: Get comments of specified post",
        summary: "Get comments of specified post",
        description:
            "### Purpose:\n- Get comments of specified post\n### Parameters:\n- group_id: Post ID, can be obtained from the link\n    - For example: https://www.toutiao.com/i7453372680222523931/\n- offset: Offset, used for pagination, default is 0, then add 20 each time\n### Return:\n- Comment list",
        docsUrl:
            "https://api.tikhub.io/#/Toutiao-App-API/get_comments_api_v1_toutiao_app_get_comments_get",
        categories: ["news-search", "toutiao"],
    },
    request: { method: "GET", path: "/api/v1/toutiao/app/get_comments" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

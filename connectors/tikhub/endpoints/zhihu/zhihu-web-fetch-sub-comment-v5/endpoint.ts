// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu Sub Comment V5",
        summary: "Get Zhihu Sub Comment V5",
        description:
            "### Purpose:\n- Get Zhihu Sub Comment V5\n### Parameters:\n- comment_id: Comment ID\n- order_by: Sort\n    - score Hottest Sort\n    - ts Latest Sort\n- limit: Number of comments per page\n- offset: Offset/Page Number\n### Returns:\n- Zhihu Sub Comment V5",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_sub_comment_v5_api_v1_zhihu_web_fetch_sub_comment_v5_get",
        categories: ["zhihu"],
    },
    request: { method: "GET", path: "/api/v1/zhihu/web/fetch_sub_comment_v5" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

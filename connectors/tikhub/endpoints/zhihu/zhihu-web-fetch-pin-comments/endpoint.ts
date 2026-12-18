// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu Pin Comments",
        summary: "Get Zhihu Pin Comments",
        description:
            "### Purpose:\n- Get the comments of a Zhihu pin\n### Parameters:\n- pin_id: Pin ID\n- order_by: Sort, score=default, ts=newest\n- limit: Number of comments per page\n- offset: Offset, take the cursor from the response for paging\n### Returns:\n- Zhihu Pin Comments",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_pin_comments_api_v1_zhihu_web_fetch_pin_comments_get",
        categories: ["zhihu"],
    },
    request: { method: "GET", path: "/api/v1/zhihu/web/fetch_pin_comments" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

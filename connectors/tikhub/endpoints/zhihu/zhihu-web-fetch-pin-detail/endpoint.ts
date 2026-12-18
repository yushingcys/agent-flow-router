// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu Pin Detail",
        summary: "Get Zhihu Pin Detail",
        description:
            "### Purpose:\n- Get the detail of a single Zhihu pin\n### Parameters:\n- pin_id: Pin ID\n### Returns:\n- Zhihu Pin Detail",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_pin_detail_api_v1_zhihu_web_fetch_pin_detail_get",
        categories: ["zhihu"],
    },
    request: { method: "GET", path: "/api/v1/zhihu/web/fetch_pin_detail" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

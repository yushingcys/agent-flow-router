// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: 生成短链接",
        summary: "生成短链接",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/handler_shorten_url_api_v1_douyin_web_handler_shorten_url_get",
        categories: ["douyin"],
    },
    request: { method: "GET", path: "/api/v1/douyin/web/handler_shorten_url" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

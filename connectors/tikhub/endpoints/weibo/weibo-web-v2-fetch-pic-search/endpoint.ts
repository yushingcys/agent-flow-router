// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Weibo picture search",
        summary: "Weibo picture search",
        description:
            "### Purpose:\n- Search Weibo picture content, aggregated by weibo ID.\n### Parameters:\n- query: Search keyword (required)\n- page: Page number (default 1)\n### Return:\n- Image list with weibo ID, thumbnail, large image URL, author info, image count\n### Note:\n- Thumbnails are automatically converted to large image URLs",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_pic_search_api_v1_weibo_web_v2_fetch_pic_search_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/web_v2/fetch_pic_search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

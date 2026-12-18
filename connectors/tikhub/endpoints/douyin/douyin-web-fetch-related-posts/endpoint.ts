// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Get related posts recommendation data",
        summary: "Get related posts recommendation data",
        description:
            "### Purpose:\n- Get related posts recommendation data\n### Parameters:\n- aweme_id: Video id\n- refresh_index: Paging index, default is 1, then increase by 1 each time for paging.\n- count: Number, default is 20, it is recommended to keep it unchanged.\n### Return:\n- Video data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_related_posts_api_v1_douyin_web_fetch_related_posts_get",
        categories: ["douyin"],
    },
    request: { method: "GET", path: "/api/v1/douyin/web/fetch_related_posts" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

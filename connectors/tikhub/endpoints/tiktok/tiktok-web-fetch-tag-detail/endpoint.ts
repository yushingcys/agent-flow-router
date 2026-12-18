// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Tag Detail",
        summary: "Tag Detail",
        description:
            "### Purpose:\n- Tag Detail\n### Parameters:\n- tag_name: Tag name\n### Return:\n- Tag Detail",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_tag_detail_api_v1_tiktok_web_fetch_tag_detail_get",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/api/v1/tiktok/web/fetch_tag_detail" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

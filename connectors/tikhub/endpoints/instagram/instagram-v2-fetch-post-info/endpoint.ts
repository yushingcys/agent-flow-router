// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V2: Get post info",
        summary: "Get post info",
        description:
            "### Purpose:\n- Get detailed information of Instagram post\n- Support shortcode or full URL\n### Parameters:\n- code_or_url: Post shortcode or full URL\n### Return:\n- `data`: Post details including media, caption, likes, comments, etc.",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V2-API/fetch_post_info_api_v1_instagram_v2_fetch_post_info_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v2/fetch_post_info" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});

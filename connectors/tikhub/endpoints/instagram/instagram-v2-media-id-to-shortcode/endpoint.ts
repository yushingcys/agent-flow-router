// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V2: Convert media ID to shortcode",
        summary: "Convert media ID to shortcode",
        description:
            "### Purpose:\n- Convert Instagram post media ID to shortcode\n- Shortcode can be used to construct post URL: instagram.com/p/{shortcode}/\n### Parameters:\n- media_id: Post media ID\n### Return:\n- `status`: Conversion status\n- `media_id`: Original media ID\n- `shortcode`: Converted shortcode",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V2-API/media_id_to_shortcode_api_v1_instagram_v2_media_id_to_shortcode_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v2/media_id_to_shortcode",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});

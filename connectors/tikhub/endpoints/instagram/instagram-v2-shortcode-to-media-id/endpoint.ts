// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V2: Convert shortcode to media ID",
        summary: "Convert shortcode to media ID",
        description:
            "### Purpose:\n- Convert Instagram post shortcode to media ID\n- Shortcode is the unique identifier in post URL, e.g., DRhvwVLAHAG in instagram.com/p/DRhvwVLAHAG/\n### Parameters:\n- shortcode: Post shortcode\n### Return:\n- `status`: Conversion status\n- `shortcode`: Original shortcode\n- `media_id`: Converted media ID",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V2-API/shortcode_to_media_id_api_v1_instagram_v2_shortcode_to_media_id_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v2/shortcode_to_media_id",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});

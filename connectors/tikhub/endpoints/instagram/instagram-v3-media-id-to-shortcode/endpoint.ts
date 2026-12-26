// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Convert media ID to shortcode",
        summary: "Convert media ID to shortcode",
        description:
            "### Purpose:\n- Convert numeric media_id to post shortcode\n- Shortcode can be used to construct post URL: instagram.com/p/{shortcode}/\n### Parameters:\n- media_id: Post media ID (numeric ID)\n### Return:\n- `data.media_id`: Original media ID\n- `data.shortcode`: Converted shortcode",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/media_id_to_shortcode_api_v1_instagram_v3_media_id_to_shortcode_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v3/media_id_to_shortcode",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

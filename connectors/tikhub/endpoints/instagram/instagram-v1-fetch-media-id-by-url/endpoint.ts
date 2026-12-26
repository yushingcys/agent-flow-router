// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V1: Convert post URL to media ID",
        summary: "Convert post URL to media ID",
        description:
            "### Purpose:\n- Get the media ID and shortcode of an Instagram post from its URL\n- Supports post (/p/) and Reels (/reel/) links\n- Unlike `/shortcode_to_media_id`, this endpoint takes a full URL directly\n### Parameters:\n- url: Post URL\n### Return:\n- `status`: Request status\n- `shortcode`: Post shortcode\n- `media_id`: Post media ID",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V1-API/fetch_media_id_by_url_api_v1_instagram_v1_fetch_media_id_by_url_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v1/fetch_media_id_by_url",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

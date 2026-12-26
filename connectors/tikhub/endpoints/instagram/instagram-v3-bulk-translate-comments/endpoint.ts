// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Bulk translate comments",
        summary: "Bulk translate comments",
        description:
            "### Purpose:\n- Bulk translate Instagram comments\n- Support translating multiple comments at once for better efficiency\n- Comment IDs can be obtained from get_post_comments API\n### Parameters:\n- comment_ids: Comment ID list, separated by commas, **max 10 IDs**\n    - Example: `18099342953509681` (single)\n    - Example: `18099342953509681,18099342953509682,18099342953509683` (multiple)\n### Note:\n- Maximum 10 comment IDs per request, exceeding will return an error\n### Return:\n- `data.comment_translations`: Translation result mapping\n    - key: Comment ID\n    - value: Translated text",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/bulk_translate_comments_api_v1_instagram_v3_bulk_translate_comments_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v3/bulk_translate_comments",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});

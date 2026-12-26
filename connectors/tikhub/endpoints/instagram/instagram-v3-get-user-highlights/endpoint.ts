// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get user highlights",
        summary: "Get user highlights",
        description:
            "### Purpose:\n- Get Instagram user's Highlights list\n- Returns all highlight collections created by the user\n- Support pagination\n### Parameters:\n- username: Instagram username (required)\n- first: Number of highlights per page (default 10, max 50)\n- after: Forward pagination cursor, from previous response `data.page_info.end_cursor`\n- before: Backward pagination cursor, from previous response `data.page_info.start_cursor`\n- last: Highlights per page for backward pagination, use with `before`\n### Return:\n- `data.edges`: Highlights list\n    - `node.id`: Highlight ID (format: highlight:xxx)\n    - `node.title`: Highlight title\n    - `node.cover_media`: Cover media info\n    - `node.cover_media_cropped_thumbnail`: Cropped cover thumbnail\n    - `node.media_count`: Number of stories in highlight\n- `data.page_info`: Pagination info\n    - `has_next_page`: Whether has next page\n    - `end_cursor`: Next page cursor (use as after parameter in next request)\n### Pagination usage:\n1. First request: Only pass `username` and `first` parameters\n2. Get `data.page_info.end_cursor` from response\n3. Next request: Pass `username`, `first`, and `after` (use end_cursor from previous)\n4. Repeat steps 2-3 until `data.page_info.has_next_page` is false",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_user_highlights_api_v1_instagram_v3_get_user_highlights_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v3/get_user_highlights",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});

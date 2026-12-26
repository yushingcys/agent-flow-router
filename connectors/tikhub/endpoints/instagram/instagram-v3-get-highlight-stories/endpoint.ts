// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get highlight stories",
        summary: "Get highlight stories",
        description:
            "### Purpose:\n- Get Instagram Highlight's detailed story/post content\n- Returns all Stories media in the highlight collection\n### Parameters:\n- highlight_id: Highlight ID, format `highlight:xxx` (get from get_user_highlights API)\n- reel_ids: Highlight ID list, comma separated (optional, if not provided only queries the highlight_id)\n    - Example: `highlight:18064916456320419,highlight:18155682898389765`\n    - Can query multiple highlights at once\n- first: Items per page (default 3)\n- last: Get last N items (default 2)\n### Return:\n- `data.story_highlight_tray`: Highlight story collection\n    - `id`: Highlight ID\n    - `title`: Highlight title\n    - `items`: Story list\n        - `id`: Story ID\n        - `pk`: Story PK\n        - `taken_at`: Published timestamp\n        - `media_type`: Media type (1=image, 2=video)\n        - `image_versions2`: Image version list\n        - `video_versions`: Video version list (exists for videos)\n        - `user`: Publisher info",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_highlight_stories_api_v1_instagram_v3_get_highlight_stories_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v3/get_highlight_stories",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});

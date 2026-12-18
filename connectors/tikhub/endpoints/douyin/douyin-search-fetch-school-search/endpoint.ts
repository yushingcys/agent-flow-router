// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Search: Fetch school search",
        summary: "Fetch school search",
        description:
            '### Purpose:\n- Fetch school information search results from Douyin App.\n- Returns a list of school names based on the input keyword, useful for user profile settings, school recommendations, etc.\n\n### Notes:\n- This API focuses on school information search, and only returns school names.\n- Set `cursor` to 0 for the first request; for pagination, use the cursor from the last response.\n- The response structure is simple and lightweight for fast lookup.\n\n### Parameters:\n- keyword: Search keyword, e.g., school name "Peking University" or city "Beijing"\n\n### Example Request Body:\n```json\npayload = {\n    "keyword": "Peking University"\n}\n```\n\n### Response (common fields, actual response may contain more fields):\n- `schools[]`: List of schools\n  - `name`: School name (e.g., "Peking University", "Beijing No.4 High School")\n- `extra`:\n  - `now`: Server timestamp in milliseconds\n  - `logid`: Log ID for request tracing\n  - `fatal_item_ids`: List of fatal item IDs (usually empty)\n- `log_pb`:\n  - `impr_id`: Impression ID for tracking\n- `status_code`: Status code (0=success)\n- `status_msg`: Status message (usually empty)',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Search-API/fetch_school_search_api_v1_douyin_search_fetch_school_search_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/search/fetch_school_search",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});

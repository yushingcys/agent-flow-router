// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Search: Fetch hashtag suggestions",
        summary: "Fetch hashtag suggestions",
        description:
            '### Purpose:\n- Fetch hashtag/challenge suggestions from Douyin App based on the input keyword.\n- Returns a list of related hashtags including name and view count.\n\n### Notes:\n- Suitable for implementing keyword suggestion features in search bars.\n- Set `cursor` to 0 and `search_id` to an empty string for the first request.\n\n### Parameters:\n- keyword: Search keyword, e.g., "game"\n\n### Request Body Example:\n```json\npayload = {\n    "keyword": "game"\n}\n```\n\n### Response (common fields, actual response may contain more fields):\n- `sug_list[]`: List of suggested hashtags\n  - `cha_name`: Hashtag name (e.g., "#game")\n  - `view_count`: Total view count\n  - `cid`: Challenge ID\n  - `group_id`: Associated group ID\n  - `tag`: Tag category (0=normal, 1=hot trend)\n- `status_code`: Status code (0=success)\n- `status_msg`: Status message (usually empty)\n- `rid`: Request ID\n- `words_query_record`:\n  - `info`: Additional info (currently empty)\n  - `words_source`: Words source ("sug")\n  - `query_id`: Query ID (usually empty)\n- `extra`:\n  - `now`: Server timestamp\n  - `logid`: Log ID\n  - `fatal_item_ids`: List of fatal item IDs (usually empty)\n  - `search_request_id`: Search request ID (usually empty)\n- `log_pb`:\n  - `impr_id`: Impression ID (for logging)',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Search-API/fetch_challenge_suggest_api_v1_douyin_search_fetch_challenge_suggest_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/search/fetch_challenge_suggest",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});

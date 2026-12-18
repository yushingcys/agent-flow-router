// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Search: Fetch general search V3",
        summary: "Fetch general search V3",
        description:
            '### Purpose:\n- Fetch Douyin general search results (V3), returning mixed cards: videos, users, related words, etc.\n- Compared with V1/V2 it has no sorting or filtering options, but pagination is simpler and the\n  response structure is unified (`config` + `items` + `pagination`).\n\n### Notes:\n- For the first request set `offset` to 0, `page` to 1, and `search_id` / `backtrace` to empty strings.\n- For pagination, pass back `offset`, `search_id` and `backtrace` from `data.pagination` of the\n  previous response, and increment `page` by 1.\n- `data.pagination.has_more` = 0 means the last page has been reached.\n- Page size is fixed at 10 and cannot be changed. `page` is capped at 200;\n  exceeding it returns a parameter error.\n\n### Parameters:\n- keyword: Search keyword, e.g., "cat"\n- offset: Offset cursor (0 for the first request)\n- page: Page number, 1-200 (1 for the first request)\n- search_id: Search ID (empty for the first request)\n- backtrace: Backtrace identifier (empty for the first request)\n\n### Request Body Example:\n```json\npayload = {\n    "keyword": "cat",\n    "offset": 0,\n    "page": 1,\n    "search_id": "",\n    "backtrace": ""\n}\n```\n\n### Response (common fields, actual response may contain more fields):\n- `config`: Search configuration returned by the upstream (passed through)\n- `items[]`: Result cards (already unwrapped by card type)\n  - Video card:\n    - `aweme_id`: Video ID\n    - `desc`: Video description\n    - `create_time`: Publish timestamp\n    - `author`: Author in...',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Search-API/fetch_general_search_v3_api_v1_douyin_search_fetch_general_search_v3_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/search/fetch_general_search_v3",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Search: Fetch video search V5",
        summary: "Fetch video search V5",
        description:
            '### Purpose:\n- Search videos by keyword (V5), returning video content only.\n- Pagination parameters match general search V3, and the response structure is unified\n  (`config` + `items` + `pagination`).\n\n### Notes:\n- For the first request set `offset` to 0, `page` to 1, and `search_id` / `backtrace` to empty strings.\n- For pagination, pass back `offset`, `search_id` and `backtrace` from `data.pagination` of the\n  previous response, and increment `page` by 1.\n- `data.pagination.has_more` = 0 means the last page has been reached.\n- Page size is fixed at 10 and cannot be changed. `page` is capped at 200;\n  exceeding it returns a parameter error.\n\n### Parameters:\n- keyword: Search keyword, e.g., "cat"\n- offset: Offset cursor (0 for the first request)\n- page: Page number, 1-200 (1 for the first request)\n- search_id: Search ID (empty for the first request)\n- backtrace: Backtrace identifier (empty for the first request)\n\n### Request Body Example:\n```json\npayload = {\n    "keyword": "cat",\n    "offset": 0,\n    "page": 1,\n    "search_id": "",\n    "backtrace": ""\n}\n```\n\n### Response (common fields, actual response may contain more fields):\n- `config`: Search configuration returned by the upstream (passed through)\n- `items[]`: Video list (already unwrapped by card type)\n  - `aweme_id`: Video ID\n  - `desc`: Video description\n  - `create_time`: Publish timestamp\n  - `author`: Author info (`uid`, `sec_uid`, `nickname`, `avatar_thumb.url_list`, etc.)\n  - `video`: Playback info (`play_addr....',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Search-API/fetch_video_search_v5_api_v1_douyin_search_fetch_video_search_v5_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/search/fetch_video_search_v5",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});

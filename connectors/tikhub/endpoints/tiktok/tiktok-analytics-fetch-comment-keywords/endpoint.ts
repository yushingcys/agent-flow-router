// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Analytics: Get comment keywords analysis",
        summary: "Get comment keywords analysis",
        description:
            '### Purpose:\n- Analyze popular keywords and topics in video comments to uncover user feedback\n- Extract main content and opinions from audience comments to understand viewer focus points\n- Support creators in optimizing content strategy and enhancing audience engagement and connection\n\n### Parameters:\n- item_id: Video ID, required parameter, can be obtained from video sharing links or TikTok Studio\n\n### Return Description:\n- `item_id`: The requested video ID\n- `key_words`: List of keywords extracted from comments, including:\n  - `key_word`: Keyword text\n  - `comments`: List of comments containing this keyword, each comment includes:\n    - `cid`: Comment ID\n    - `text`: Comment content\n    - `create_date`: Comment creation timestamp\n    - `digg_count`: Number of likes on the comment\n    - `comment_type`: Comment type\n    - `comment_author`: Comment author information\n      - `uid`: User ID\n      - `nick_name`: User nickname\n      - `cover`: User avatar information\n        - `url_list`: List of avatar URLs\n\n### Example Response:\n```json\n{\n  "code": 200,\n  "router": "/api/v1/tiktok/analytics/fetch_comment_keywords",\n  "params": {\n    "item_id": "7502551047378832671"\n  },\n  "data": {\n    "item_id": "7502551047378832671",\n    "key_words": [\n      {\n        "key_word": "tik tok",\n        "comments": [\n          {\n            "cid": "7502621950457463574",\n            "comment_author": {\n              "nick_name": "ollie_russell05",\n              "uid": "7332627012203414560"\n    ...',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Analytics-API/fetch_comment_keywords_api_v1_tiktok_analytics_fetch_comment_keywords_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/analytics/fetch_comment_keywords",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

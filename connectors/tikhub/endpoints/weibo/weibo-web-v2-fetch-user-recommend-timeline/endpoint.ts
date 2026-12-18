// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Get user recommend timeline",
        summary: "Get user recommend timeline",
        description:
            '### Purpose:\n- Get recommended timeline content from Weibo homepage, displaying personalized recommendations based on user interests.\n### Parameters:\n- refresh: Refresh type (0=normal refresh, 1=force refresh)\n- group_id: Group ID (can be obtained through fetch_all_groups)\n- containerid: Container ID (usually same as group_id)\n- extparam: Extended parameters (default "discover|new_feed")\n- max_id: Pagination cursor, pass "0" for first request\n- count: Count (default 10, suggested 5-20)\n### Return:\n- Recommended post list, including post content, author info, interaction data\n- Contains max_id field for pagination\n### Note:\n- Recommend calling fetch_all_groups first to get available groups',
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_user_recommend_timeline_api_v1_weibo_web_v2_fetch_user_recommend_timeline_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/web_v2/fetch_user_recommend_timeline",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu AI Search (v2)",
        summary: "Get Zhihu AI Search (v2)",
        description:
            '### Purpose:\n- Get Zhihu AI Search results (new endpoint)\n### Parameters:\n- message_content: Search Content\n- chat_mode: Chat mode, default FAST\n- session_id: Session ID for multi-turn\n### Returns:\n- Zhihu AI Search results as an event list {"events": [...]}',
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_ai_search_stream_api_v1_zhihu_web_fetch_ai_search_stream_get",
        categories: ["zhihu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/zhihu/web/fetch_ai_search_stream",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.005 },
        },
    },
});

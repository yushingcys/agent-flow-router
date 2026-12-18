// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xigua App V2: Search video",
        summary: "Search video",
        description:
            "### Purpose:\n- Search video\n### Parameters:\n- keyword: Keyword\n- offset: Offset, pass 0 for the first request, pass the offset returned by the previous request for subsequent requests\n- order_type: Order type, empty for default sorting, the following are optional sorting methods.\n    - Newest: publish_time\n    - Hottest: play_count\n- min_duration: Minimum duration, default empty, in seconds.\n- max_duration: Maximum duration, default empty, in seconds.\n### Return:\n- Video list",
        docsUrl:
            "https://api.tikhub.io/#/Xigua-App-V2-API/search_video_api_v1_xigua_app_v2_search_video_get",
        categories: ["xigua"],
    },
    request: { method: "GET", path: "/api/v1/xigua/app/v2/search_video" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

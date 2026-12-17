// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Search video",
        summary: "Search video",
        description:
            '### Purpose:\n- Search video\n### Parameters:\n- keyword: Search keyword\n- count: Number per page, it is recommended to keep the default value 20.\n- offset: Page offset, 0 for the first request, need to provide for the second paging.\n- search_id: Search id, empty for the first request, need to provide for the second paging, need to get it from the return response of the last request.\n    - For example: search_id = "20240828035554C02011379EBB6A00E00B"\n    - JSON Path-1 : $.data.extra.logid\n    - JSON Path-2 : $.data.log_pb.impr_id\n- cookie: User cookie (If you need to search with your own account, or encounter an interface error, you can provide the cookie yourself, default is not required)\n### Return:\n- Video list',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_search_video_api_v1_tiktok_web_fetch_search_video_get",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/api/v1/tiktok/web/fetch_search_video" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

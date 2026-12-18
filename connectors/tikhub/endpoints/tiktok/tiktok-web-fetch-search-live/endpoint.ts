// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Search live",
        summary: "Search live",
        description:
            '### Purpose:\n- Search live\n### Parameters:\n- keyword: Search keyword\n- count: Number per page\n- offset: Page offset, 0 for the first request, need to provide for the second paging.\n- search_id: Search id, empty for the first request, need to provide for the second paging, need to get it from the return response of the last request.\n    - For example: search_id = "20240828035554C02011379EBB6A00E00B"\n    - JSON Path-1 : $.data.extra.logid\n    - JSON Path-2 : $.data.log_pb.impr_id\n- cookie: User cookie (If you need to search with your own account, or encounter an interface error, you can provide the cookie yourself, default is not required)\n### Return:\n- Live list',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_search_live_api_v1_tiktok_web_fetch_search_live_get",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/api/v1/tiktok/web/fetch_search_live" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

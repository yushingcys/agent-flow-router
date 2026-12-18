// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Search user",
        summary: "Search user",
        description:
            '### Purpose:\n- Search user\n### Parameters:\n- keyword: Search keyword\n- cursor: Page cursor, 0 for the first request, need to provide for the second paging, generally the keyword of this value is offset or cursor.\n- search_id: Search id, empty for the first request, need to provide for the second paging, need to get it from the return response of the last request.\n    - For example: search_id = "20240828035554C02011379EBB6A00E00B"\n    - JSON Path-1 : $.data.extra.logid\n    - JSON Path-2 : $.data.log_pb.impr_id\n- cookie: User cookie (If you need to search with your own account, or encounter an interface error, you can provide the cookie yourself, default is not required)\n### Return:\n- User list\n### Note:\n- If the `status_code` in the `data` field of the interface response is not 0, it means that the search request was not successful. Please check the exceptions in the response. You may be searching for keywords that TikTok does not allow, or searching for sensitive content. Please change the keywords and try again.',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_search_user_api_v1_tiktok_web_fetch_search_user_get",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/api/v1/tiktok/web/fetch_search_user" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Xingtu: Get Author Live Watch Distribution V1",
        summary: "Get Author Live Watch Distribution V1",
        description:
            "### Purpose:\n- Get the audience distribution of the author's live streams\n- The interface data is requested using an enterprise account, which is more expensive.\n### Parameters:\n- oAuthorId: Xingtu author id, can be obtained from the following interfaces:\n    - `/api/v1/douyin/xingtu/get_xingtu_kolid_by_uid`\n    - `/api/v1/douyin/xingtu/get_xingtu_kolid_by_sec_user_id`\n    - `/api/v1/douyin/xingtu/get_xingtu_kolid_by_unique_id`\n- liveCrowdType (optional): Crowd type, AUDIENCE / FANS\n- liveType (optional): Live type, ALL / GAME / ECOMMERCE / OTHER\n- All of the above are optional and fall back to the upstream defaults\n### Return:\n- Author live-streaming audience distribution",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-API/author_live_watch_distribution_v1_api_v1_douyin_xingtu_author_live_watch_distribution_v1_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu/author_live_watch_distribution_v1",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});

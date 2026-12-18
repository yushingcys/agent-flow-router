// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Knowledge Video",
        summary: "Knowledge Video",
        description:
            "### Purpose:\n- Knowledge Video\n### Parameters:\n- count: Number per page, default is 16\n- refresh_index: Paging index, default is 1\n- cookie: User provided Cookie, it is recommended to use your own Douyin Cookie, otherwise there may be a problem of data duplication when paging\n- Guest cookie acquisition interface: https://api.tikhub.io/api/v1/douyin/web/fetch_douyin_web_guest_cookie\n\n### Return:\n- Knowledge Video data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_knowledge_aweme_api_v1_douyin_web_fetch_knowledge_aweme_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/web/fetch_knowledge_aweme",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

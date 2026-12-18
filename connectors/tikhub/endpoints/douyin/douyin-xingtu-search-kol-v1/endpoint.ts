// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu: Search Kol V1",
        summary: "Search Kol V1",
        description:
            "### Purpose:\n- Search Kol V1\n- The interface data is requested using an enterprise account, which is more expensive.\n- Price: 0.02$ / time\n### Parameters:\n- keyword: Keyword\n- platformSource:\n    - Platform source, supports the following parameters:\n    - _1 :Douyin\n    - _2 :Toutiao\n    - _3 :Xigua\n- page: Page number, starting from 1\n### Return:\n- Kol List",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-API/search_kol_v1_api_v1_douyin_xingtu_search_kol_v1_get",
        categories: ["douyin"],
    },
    request: { method: "GET", path: "/api/v1/douyin/xingtu/search_kol_v1" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});

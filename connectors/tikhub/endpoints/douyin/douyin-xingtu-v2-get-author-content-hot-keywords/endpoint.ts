// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Author Content Hot Keywords",
        summary: "Get Author Content Hot Keywords",
        description:
            "### Purpose:\n- Get creator/author content hot keywords\n- Price: 0.002$ / time\n### Parameters:\n- author_id: Creator/author ID\n- keyword_type: Keyword type, default 0\n### Return:\n- Creator content hot keywords data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_author_content_hot_keywords_api_v1_douyin_xingtu_v2_get_author_content_hot_keywords_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_author_content_hot_keywords",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

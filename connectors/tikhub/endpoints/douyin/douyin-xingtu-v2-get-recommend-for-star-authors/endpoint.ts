// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Xingtu V2: Get Recommend Similar Star Authors",
        summary: "Get Recommend Similar Star Authors",
        description:
            "### Purpose:\n- Get similar creator recommendation\n- Price: 0.002$ / time\n### Parameters:\n- author_ids: List of creator/author IDs\n- similar_type: Similarity type\n    - `comprehension`: Comprehensive similarity\n    - `content`: Content similarity\n    - `audience`: Audience similarity\n    - `commercial`: Commercial capability similarity\n- page: Page number, default 1\n### Return:\n- Similar creator recommendation data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_recommend_for_star_authors_api_v1_douyin_xingtu_v2_get_recommend_for_star_authors_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/xingtu_v2/get_recommend_for_star_authors",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

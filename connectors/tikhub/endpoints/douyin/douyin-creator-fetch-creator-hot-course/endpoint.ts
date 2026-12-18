// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Creator: Get creator hot course",
        summary: "Get creator hot course",
        description:
            "### Purpose:\n- Get Douyin creator platform hot course data or selected topic courses\n### Parameters:\n- order: Order type (1=recommended order, 2=most popular, 3=latest upload)\n- limit: Items per page (recommended 24, range 1-100)\n- offset: Offset (starting position)\n- category_id: Selected topic category ID (empty for hot courses, specific ID for selected topics)\n    Available values:\n    - 6976547830546582816: Knowledge Category\n    - 6976547923849006336: Life Category\n    - 6976547940311633165: Entertainment Category\n    - 6976547972108635404: Food Category\n    - 6980288134957272352: Positive Energy\n    - 6980288181744766219: Gaming Category\n    - 6980288219548011776: General\n### Return:\n- Hot course data or selected topic course data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Creator-API/fetch_creator_hot_course_api_v1_douyin_creator_fetch_creator_hot_course_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/creator/fetch_creator_hot_course",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

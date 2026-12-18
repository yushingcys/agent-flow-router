// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Creator: Get creator content creation course",
        summary: "Get creator content creation course",
        description:
            "### Purpose:\n- Get Douyin creator platform content creation courses for specified category\n### Parameters:\n- category_id: Category ID (for more category IDs, please refer to the content creation category interface)\n    Common category ID examples:\n    - 184: Video Creation\n    - 185: Live Streaming Creation\n    - 186: Image & Text Creation\n    - 188: Food Video Creation\n    - 180: Content Creation Basics\n- order: Order type (1=recommended order, 2=most popular, 3=latest upload)\n- limit: Items per page (recommended 24, range 1-100)\n- offset: Offset (starting position)\n### Return:\n- Content creation course data for specified category",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Creator-API/fetch_creator_content_course_api_v1_douyin_creator_fetch_creator_content_course_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/creator/fetch_creator_content_course",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

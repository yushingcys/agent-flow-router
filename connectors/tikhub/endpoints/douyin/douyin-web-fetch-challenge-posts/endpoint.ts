// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Challenge Posts",
        summary: "Challenge Posts",
        description:
            "### Purpose:\n- Challenge Posts\n### Parameters:\n- challenge_id: Challenge id\n- sort_type: Sort type\n    - 0: Comprehensive sorting 1: Hottest sorting 2: Latest sorting\n- cursor: Cursor\n- count: Number\n- cookie: User provided Cookie, used to get more data\n### Return:\n- Challenge Posts",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_challenge_posts_api_v1_douyin_web_fetch_challenge_posts_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/web/fetch_challenge_posts",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

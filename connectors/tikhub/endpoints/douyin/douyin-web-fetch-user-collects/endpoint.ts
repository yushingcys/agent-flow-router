// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Get user collection",
        summary: "Get user collection",
        description:
            "### Purpose:\n- Get user collection\n### Parameters:\n- max_cursor: Maximum cursor\n- counts: Number per page\n- cookie: User's web version of Douyin Cookie (This interface requires users to provide their own Cookie)\n### Return:\n- User collection data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_user_collects_api_v1_douyin_web_fetch_user_collects_post",
        categories: ["douyin"],
    },
    request: { method: "POST", path: "/api/v1/douyin/web/fetch_user_collects" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Web: Get collection videos with your Cookie",
        summary: "Get collection videos with your Cookie",
        description:
            "### Purpose:\n- Retrieve videos in your own collection. Send all parameters in a JSON request body.\n### Parameters:\n- collects_id: Collection ID returned by `/api/v1/douyin/web/fetch_user_collects`.\n- cookie: Required web Douyin login Cookie of the collection owner.\n- max_cursor: Use 0 for the first page and the returned cursor for the next page.\n- counts: Number per page, defaults to 20.\n### Return:\n- Video list aweme_list, pagination cursor, and has_more.",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_user_collects_videos_with_cookie_api_v1_douyin_web_fetch_user_collects_videos_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/web/fetch_user_collects_videos",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Get user video collection list",
        summary: "Get user video collection list",
        description:
            "### Purpose:\n- Get video collection list of specified user.\n### Parameters:\n- uid: User ID (required)\n### Return:\n- Collection list, including collection ID, name, description, video count\n### Note:\n- Collection list affected by user privacy settings\n- Some users may not have created video collections",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_user_video_collection_list_api_v1_weibo_web_v2_fetch_user_video_collection_list_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/web_v2/fetch_user_video_collection_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

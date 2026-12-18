// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Bilibili Web: Gets video data from a collection folder",
        summary: "Gets video data from a collection folder",
        description:
            "### Purpose:\n- Gets video data from a collection folder\n### Parameters:\n- folder_id: collection folder id\n- pn: Page number\n### Return:\n- video data from collection folder",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Web-API/fetch_user_collection_videos_api_v1_bilibili_web_fetch_user_collection_videos_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/web/fetch_user_collection_videos",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xigua App V2: Get single video play URL",
        summary: "Get single video play URL",
        description:
            "### Purpose:\n- Get single video play URL, the interface returns the decoded play URL, which can be used directly.\n### Parameters:\n- item_id: Video id\n### Return:\n- Play URL of the video, plaintext link.",
        docsUrl:
            "https://api.tikhub.io/#/Xigua-App-V2-API/fetch_one_video_play_url_api_v1_xigua_app_v2_fetch_one_video_play_url_get",
        categories: ["xigua"],
    },
    request: {
        method: "GET",
        path: "/api/v1/xigua/app/v2/fetch_one_video_play_url",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

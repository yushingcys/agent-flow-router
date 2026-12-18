// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xigua App V2: Get single video data",
        summary: "Get single video data",
        description:
            "### Purpose:\n- Get single video data (less information, does not include title and other information, but includes information about related videos)\n### Parameters:\n- item_id: Video id\n### Return:\n- Video data, which contains the Base64 encoded playback address of the video link, which needs to be decoded and used by the front end, or use /fetch_one_video_play_url to get the playback link.",
        docsUrl:
            "https://api.tikhub.io/#/Xigua-App-V2-API/fetch_one_video_api_v1_xigua_app_v2_fetch_one_video_get",
        categories: ["xigua"],
    },
    request: { method: "GET", path: "/api/v1/xigua/app/v2/fetch_one_video" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

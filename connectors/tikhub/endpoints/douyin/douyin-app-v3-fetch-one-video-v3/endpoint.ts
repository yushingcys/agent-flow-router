// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin App V3: Get single video data V3 (No copyright restrictions)",
        summary: "Get single video data V3 (No copyright restrictions)",
        description:
            "### Purpose:\n- Get single video data, support article, photo, video, etc.\n- V3 version of the interface, which solves the copyright restriction problem and can obtain more restricted content, such as content with Reason 8 returned by V1 and V2 versions and some articles or short dramas.\n### Parameters:\n- aweme_id: Video id\n### Return:\n- Video data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/fetch_one_video_v3_api_v1_douyin_app_v3_fetch_one_video_v3_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/app/v3/fetch_one_video_v3",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

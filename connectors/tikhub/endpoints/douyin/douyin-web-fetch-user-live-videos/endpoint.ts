// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Get user live video data",
        summary: "Get user live video data",
        description:
            "### Purpose:\n- Get user live video data\n### Parameters:\n- webcast_id: Room webcast_id\n- Acquisition method:\n    - Assuming your live room link is: https://www.douyin.com/root/live/376034101029\n    - Then the live room webcast_id is: 376034101029\n    - The webcast_id is the last number of the live room link, which is different from the room_id.\n### Return:\n- Live stream data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_user_live_videos_api_v1_douyin_web_fetch_user_live_videos_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/web/fetch_user_live_videos",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Web: Gets the live stream data of the specified user by room_id V2",
        summary:
            "Gets the live stream data of the specified user by room_id V2",
        description:
            "### Purpose:\n- Gets the live stream data of the specified user V2\n### Parameters:\n- room_id: Room room_id\n### Return:\n- Live stream data\n### Note:\nThe modify_time field is the last update time of the live room, which is equivalent to the start time. If the live stream is offline, it will not be reset to 0, but will always maintain the last update time.",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_user_live_videos_by_room_id_v2_api_v1_douyin_web_fetch_user_live_videos_by_room_id_v2_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/web/fetch_user_live_videos_by_room_id_v2",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

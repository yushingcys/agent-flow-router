// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Web: Get live video data of specified user by sec_uid",
        summary: "Get live video data of specified user by sec_uid",
        description:
            "### Purpose\n- Get live video data of specified user by sec_uid\n### Parameters\n- sec_uid: User sec_uid, also called sec_user_id, can be found in the user's homepage link.\n### Return\n- Live stream data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_user_live_videos_by_sec_uid_api_v1_douyin_web_fetch_user_live_videos_by_sec_uid_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/web/fetch_user_live_videos_by_sec_uid",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

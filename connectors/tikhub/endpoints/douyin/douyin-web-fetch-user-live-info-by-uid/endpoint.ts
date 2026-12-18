// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Get user live information by UID",
        summary: "Get user live information by UID",
        description:
            "### Purpose:\n- Get user live information by UID\n### Parameters:\n- uid: User UID\n### Return:\n- User live information, including room_id and live_status",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_user_live_info_by_uid_api_v1_douyin_web_fetch_user_live_info_by_uid_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/web/fetch_user_live_info_by_uid",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

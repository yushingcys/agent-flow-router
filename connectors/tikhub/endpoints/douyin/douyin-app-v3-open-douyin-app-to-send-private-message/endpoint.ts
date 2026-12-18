// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin App V3: Generate Douyin share link, call Douyin APP, and send private messages to specified users",
        summary:
            "Generate Douyin share link, call Douyin APP, and send private messages to specified users",
        description:
            "### Purpose:\n- Generate Douyin share link, call Douyin APP, and send private messages to specified users\n\n### Parameters:\n- uid: User id\n- sec_uid: User sec_uid\n- Note: Please make sure that both user_id and sec_uid have values, otherwise you cannot send private messages to the specified user.\n\n### Return:\n- Share link",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/open_douyin_app_to_send_private_message_api_v1_douyin_app_v3_open_douyin_app_to_send_private_message_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/app/v3/open_douyin_app_to_send_private_message",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

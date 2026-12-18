// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Encrypt user uid to sec_user_id",
        summary: "Encrypt user uid to sec_user_id",
        description:
            "### Purpose:\n- Encrypt user uid to sec_user_id\n### Parameters:\n- uid: User uid, which is the short_id of the Douyin number\n### Return:\n- User information",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/encrypt_uid_to_sec_user_id_api_v1_douyin_web_encrypt_uid_to_sec_user_id_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/web/encrypt_uid_to_sec_user_id",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get User Profile QRCode",
        summary: "Get User Profile QRCode",
        description:
            "### Purpose:\n- Generate user profile QR code\n- Either core_user_id or sec_uid is required\n- Price: 0.002$ / time\n### Parameters:\n- core_user_id: User core ID (pick one with sec_uid)\n- sec_uid: User sec_uid (pick one with core_user_id)\n### Return:\n- User profile QR code data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_user_profile_qrcode_api_v1_douyin_xingtu_v2_get_user_profile_qrcode_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_user_profile_qrcode",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});

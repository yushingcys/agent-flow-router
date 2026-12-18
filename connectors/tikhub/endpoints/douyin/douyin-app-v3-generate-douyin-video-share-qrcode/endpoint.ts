// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin App V3: Generate Douyin video share QR code",
        summary: "Generate Douyin video share QR code",
        description:
            "### Purpose:\n- Generate Douyin video share QR code\n### Parameters:\n- object_id: Video id or author uid\n### Return:\n- QR code data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/generate_douyin_video_share_qrcode_api_v1_douyin_app_v3_generate_douyin_video_share_qrcode_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/app/v3/generate_douyin_video_share_qrcode",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

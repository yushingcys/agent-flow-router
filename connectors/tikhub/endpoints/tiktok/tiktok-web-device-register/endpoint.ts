// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Register device for TikTok Web",
        summary: "Register device for TikTok Web",
        description:
            '### Purpose:\n- Register device to generate device ID and guest Cookie for TikTok Web\n### Parameters:\n- None\n### Return:\n- Device registration information, including device ID and guest Cookie\n# [响应/Response]:\n```json\n{\n    "deviceId": "7556227929396708877",\n    "cookie": "tt_chain_token=wBqjjz5I8m1bt96uxA1s8A==",\n    "user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/90.0.4430.212 Safari/537.36"\n}\n```',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/device_register_api_v1_tiktok_web_device_register_get",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/api/v1/tiktok/web/device_register" },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});

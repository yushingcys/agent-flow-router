// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Get share QR code",
        summary: "Get share QR code",
        description:
            "### Purpose:\n- Get share QR code\n### Parameters:\n- object_id: Object id, currently supports the uid in the response of the personal homepage interface as a parameter.\n### Return:\n- QR code image",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_share_qr_code_api_v1_tiktok_app_v3_fetch_share_qr_code_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_share_qr_code",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

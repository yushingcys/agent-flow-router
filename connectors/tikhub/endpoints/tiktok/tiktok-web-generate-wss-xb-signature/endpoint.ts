// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Generate TikTok WSS X-Bogus signature",
        summary: "Generate TikTok WSS X-Bogus signature",
        description:
            "### Purpose:\n- Generate X-Bogus signature required for TikTok Live WSS connection\n### Parameters:\n- user_agent: User browser agent (optional, uses default UA if not provided)\n### Return:\n- x_bogus: WSS X-Bogus signature string",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/generate_wss_xb_signature_api_v1_tiktok_web_generate_wss_xb_signature_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/web/generate_wss_xb_signature",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

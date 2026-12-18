// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Generate browser fingerprint",
        summary: "Generate browser fingerprint",
        description:
            "### Purpose:\n- Generate random browser fingerprint data for custom msToken request\n### Parameters:\n- browser_type: Specify browser type, options:\n    - chrome_windows: Chrome + Windows\n    - chrome_mac: Chrome + macOS\n    - firefox_windows: Firefox + Windows\n    - firefox_mac: Firefox + macOS\n    - Leave empty for random selection\n### Return:\n- Browser fingerprint data",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/generate_fingerprint_api_v1_tiktok_web_generate_fingerprint_get",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/api/v1/tiktok/web/generate_fingerprint" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

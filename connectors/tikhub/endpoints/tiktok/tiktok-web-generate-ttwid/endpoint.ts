// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Generate ttwid",
        summary: "Generate ttwid",
        description:
            "### Purpose:\n- Generate ttwid\n### Parameters:\n- None\n### Return:\n- ttwid",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/generate_ttwid_api_v1_tiktok_web_generate_ttwid_get",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/api/v1/tiktok/web/generate_ttwid" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

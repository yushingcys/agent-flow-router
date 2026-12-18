// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Generate hashed ID",
        summary: "Generate hashed ID",
        description:
            "### Purpose:\n- Generate hashed ID for TikTok Web\n### Parameters:\n- email: Email address\n### Return:\n- Generated hashed ID string",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/generate_hashed_id_api_v1_tiktok_web_generate_hashed_id_get",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/api/v1/tiktok/web/generate_hashed_id" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

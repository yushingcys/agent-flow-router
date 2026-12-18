// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Get user unique_id",
        summary: "Get user unique_id",
        description:
            "### Purpose:\n- Get user unique_id\n### Parameters:\n- url: User homepage link\n### Return:\n- unique_id",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/get_unique_id_api_v1_tiktok_web_get_unique_id_get",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/api/v1/tiktok/web/get_unique_id" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

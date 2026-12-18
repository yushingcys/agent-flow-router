// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Get list unique_id",
        summary: "Get list unique_id",
        description:
            "### Purpose:\n- Get list unique_id\n### Parameters:\n- url: User homepage link (Support up to 20 links)\n### Return:\n- unique_id",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/get_all_unique_id_api_v1_tiktok_web_get_all_unique_id_post",
        categories: ["tiktok"],
    },
    request: { method: "POST", path: "/api/v1/tiktok/web/get_all_unique_id" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

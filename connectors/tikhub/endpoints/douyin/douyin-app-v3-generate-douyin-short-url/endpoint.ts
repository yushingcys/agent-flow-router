// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin App V3: Generate Douyin short link",
        summary: "Generate Douyin short link",
        description:
            "### Purpose:\n- Generate Douyin short link\n### Parameters:\n- url: Douyin link\n### Return:\n- Short link data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/generate_douyin_short_url_api_v1_douyin_app_v3_generate_douyin_short_url_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/app/v3/generate_douyin_short_url",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

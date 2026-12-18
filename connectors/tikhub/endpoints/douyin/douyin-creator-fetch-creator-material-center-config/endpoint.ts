// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Creator: Get creator material center config",
        summary: "Get creator material center config",
        description:
            "### Purpose:\n- Get Douyin creator material center configuration\n### Return:\n- Creator material center config data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Creator-API/fetch_creator_material_center_config_api_v1_douyin_creator_fetch_creator_material_center_config_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/creator/fetch_creator_material_center_config",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

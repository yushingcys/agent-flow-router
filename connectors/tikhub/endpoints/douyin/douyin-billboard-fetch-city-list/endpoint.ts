// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Billboard: Fetch Chinese city list",
        summary: "Fetch Chinese city list",
        description:
            "### Purpose:\n- Get city list\n### Parameters:\n- None\n### Return:\n- Chinese city list",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Billboard-API/fetch_city_list_api_v1_douyin_billboard_fetch_city_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/billboard/fetch_city_list",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

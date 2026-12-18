// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin App V3: Get Douyin hot search list data",
        summary: "Get Douyin hot search list data",
        description:
            "### Purpose:\n- Get Douyin hot search list data, including:\n    - Hot search list\n    - Seeding list\n    - Entertainment list\n    - Social list\n    - Challenge list\n\n### Parameters:\n- board_type:\n    - 0: Hot search list (default)\n    - 2: Other lists, such as seeding list, etc., need to pass in the corresponding board_sub_type parameter.\n- board_sub_type:\n    - Empty string: Hot search list (default)\n    - seeding: Seeding list\n    - 2: Entertainment list\n    - 4: Social list\n    - hotspot_challenge: Challenge list\n### Return:\n- Hot search list data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/fetch_hot_search_list_api_v1_douyin_app_v3_fetch_hot_search_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/app/v3/fetch_hot_search_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

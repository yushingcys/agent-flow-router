// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Billboard: Fetch work like audience portrait - hot list only",
        summary: "Fetch work like audience portrait - hot list only",
        description:
            "### Purpose:\n- Get the work like audience portrait\n### Parameters:\n- aweme_id: Work id\n- option: Option\n    - 1 Mobile price\n    - 2 Gender distribution\n    - 3 Age distribution\n    - 4 Regional distribution - province\n    - 5 Regional distribution - city\n    - 6 City level\n    - 7 Mobile brand distribution\n### Return:\n- Work like audience portrait",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Billboard-API/fetch_hot_user_portrait_list_api_v1_douyin_billboard_fetch_hot_user_portrait_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/billboard/fetch_hot_user_portrait_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

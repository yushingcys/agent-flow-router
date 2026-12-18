// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get daren core metrics",
        summary: "Get daren core metrics",
        description:
            '### Purpose:\n- Get daren core metrics data\n### Parameters:\n- user_id: Douyin uid (numeric, e.g. "3100268042915212")\n### Return:\n- Follower count, like count, video count, engagement rate and other core metrics',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_daren_great_item_mile_info_api_v1_douyin_index_fetch_daren_great_item_mile_info_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_daren_great_item_mile_info",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

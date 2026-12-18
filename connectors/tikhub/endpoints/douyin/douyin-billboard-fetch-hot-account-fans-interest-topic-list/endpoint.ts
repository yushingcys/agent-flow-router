// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Billboard: Fetch fan interest topic in the last 3 days 10 topics",
        summary: "Fetch fan interest topic in the last 3 days 10 topics",
        description:
            "### Purpose:\n- Get the fan interest topic in the last 3 days 10 topics\n### Parameters:\n- sec_uid: User sec_id\n### Return:\n- Fan interest topic in the last 3 days 10 topics",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Billboard-API/fetch_hot_account_fans_interest_topic_list_api_v1_douyin_billboard_fetch_hot_account_fans_interest_topic_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path:
            "/api/v1/douyin/billboard/fetch_hot_account_fans_interest_topic_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Billboard: Fetch account fan data trend",
        summary: "Fetch account fan data trend",
        description:
            "### Purpose:\n- Get the account fan data trend\n### Parameters:\n- sec_uid: User sec_id\n- option: Option, 2 New like 3 New work 4 New comment 5 New share\n- date_window: Data point granularity in hours, one of 1/24 (one point per hour / per day), default 24\n### Return:\n- Account fan data trend",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Billboard-API/fetch_hot_account_trends_list_api_v1_douyin_billboard_fetch_hot_account_trends_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/billboard/fetch_hot_account_trends_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

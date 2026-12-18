// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Billboard: Fetch work comment analysis word cloud weight",
        summary: "Fetch work comment analysis word cloud weight",
        description:
            "### Purpose:\n- Get the work comment analysis word cloud weight\n### Parameters:\n- aweme_id: Work id\n### Return:\n- Work comment analysis word cloud weight",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Billboard-API/fetch_hot_comment_word_list_api_v1_douyin_billboard_fetch_hot_comment_word_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/billboard/fetch_hot_comment_word_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

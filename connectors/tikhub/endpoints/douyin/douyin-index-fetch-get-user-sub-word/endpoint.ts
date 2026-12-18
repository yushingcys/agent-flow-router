// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get user subscribed keywords",
        summary: "Get user subscribed keywords",
        description:
            "### Purpose:\n- Get subscribed keyword list for the current logged-in user in Douyin Index\n### Return:\n- List of keywords subscribed by the user",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_get_user_sub_word_api_v1_douyin_index_fetch_get_user_sub_word_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_get_user_sub_word",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

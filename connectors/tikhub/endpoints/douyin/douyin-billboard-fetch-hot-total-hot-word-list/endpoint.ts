// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Billboard: Fetch all hot content words",
        summary: "Fetch all hot content words",
        description:
            '### Purpose:\n- Get the list of all content words\n### Parameters:\n- page_num: Page number\n- page_size: Number of items per page\n- date_window: Time window in hours, one of 24/72/168 (last 1 day / 3 days / 7 days), default 24\n- keyword: Search keyword\n### Request Example:\n```json\n{\n    "page_num": 1,\n    "page_size": 10,\n    "date_window": 24,\n    "keyword": "抖音"\n}\n```\n### Return:\n- List of all content words',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Billboard-API/fetch_hot_total_hot_word_list_api_v1_douyin_billboard_fetch_hot_total_hot_word_list_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/billboard/fetch_hot_total_hot_word_list",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

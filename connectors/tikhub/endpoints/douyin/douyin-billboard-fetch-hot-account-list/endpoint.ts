// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Billboard: Fetch hot account list",
        summary: "Fetch hot account list",
        description:
            '### Purpose:\n- Get the hot account\n### Parameters:\n- date_window: Time window in hours, one of 24/72/168 (last 1 day / 3 days / 7 days), default 24\n- page_num: Page number, default 1\n- page_size: Number of items per page, default 10\n- query_tag: Vertical category tag filter, empty for all, tag ids come from the fetch_content_tag endpoint\n### Request Example:\n```json\n{\n    "date_window": 24,\n    "page_num": 1,\n    "page_size": 10,\n    "query_tag": {"value": 628, "children": [{"value": 62808}, {"value": 62804}]}\n}\n```\n### Return:\n- Hot account',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Billboard-API/fetch_hot_account_list_api_v1_douyin_billboard_fetch_hot_account_list_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/billboard/fetch_hot_account_list",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

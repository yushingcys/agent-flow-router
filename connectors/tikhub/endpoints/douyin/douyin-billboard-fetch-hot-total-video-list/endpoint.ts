// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Billboard: Fetch video hot list",
        summary: "Fetch video hot list",
        description:
            '### Purpose:\n- Get the video list\n### Parameters:\n- page: Page number\n- page_size: Number of items per page\n- date_window: Time window in hours, one of 1/24/72/168 (last 1 hour / 1 day / 3 days / 7 days), default 24\n- sub_type: List category, 1001 Video total list 1002 Low fan explosion 1003 High completion rate 1004 High fan growth rate 1005 High like rate\n- keyword: Search keyword to filter the billboard, empty for all\n- tags: Vertical category tag filter, empty for all, tag ids come from the fetch_content_tag endpoint\n### Request Example:\n```json\n{\n    "page": 1,\n    "page_size": 10,\n    "date_window": 24,\n    "sub_type": 1001,\n    "keyword": "",\n    "tags": [\n        {"value": 628, "children": [{"value": 62808}, {"value": 62804}]}\n    ]\n}\n```\n### Return:\n- Video list',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Billboard-API/fetch_hot_total_video_list_api_v1_douyin_billboard_fetch_hot_total_video_list_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/billboard/fetch_hot_total_video_list",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

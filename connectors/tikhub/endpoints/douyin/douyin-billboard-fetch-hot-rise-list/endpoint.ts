// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Billboard: Fetch rising hot list",
        summary: "Fetch rising hot list",
        description:
            "### Purpose:\n- Get the rising hot list\n### Parameters:\n- page: Page number\n- page_size: Number of items per page\n- order: Sorting method\n    - rank Sort by popularity\n    - rank_diff Sort by ranking change\n- sentence_tag: Hot category tag, get from hot list category, multiple categories separated by commas, empty for all\n- keyword: Hot search term\n### Return:\n- Rising hot list",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Billboard-API/fetch_hot_rise_list_api_v1_douyin_billboard_fetch_hot_rise_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/billboard/fetch_hot_rise_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

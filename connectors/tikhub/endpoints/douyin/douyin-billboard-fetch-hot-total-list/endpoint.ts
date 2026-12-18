// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Billboard: Fetch total hot list",
        summary: "Fetch total hot list",
        description:
            "### Purpose:\n- Get the total hot list\n### Parameters:\n- page: Page number\n- page_size: Number of items per page\n- type: Snapshot type snapshot view by time range view by time range.\n    - Note: snapshot_time is valid when snapshot, start_date and end_date are valid when range\n- snapshot_time: Snapshot time format yyyyMMddHHmmss\n- start_date: Snapshot start time format yyyyMMdd\n- end_date: Snapshot end time format yyyyMMdd\n- sentence_tag: Hot category tag, get from hot list category, multiple categories separated by commas, empty for all\n- keyword: Hot search term\n### Return:\n- Total hot list",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Billboard-API/fetch_hot_total_list_api_v1_douyin_billboard_fetch_hot_total_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/billboard/fetch_hot_total_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Billboard: Fetch hot list category",
        summary: "Fetch hot list category",
        description:
            "### Purpose:\n- Get the id and popularity of the hot list category\n- Note: Using start_date and end_date parameters requires removing the snapshot_time parameter\n- Note: snapshot_time and start_date, end_date parameters cannot be empty at the same time\n### Parameters:\n- billboard_type: Billboard type\n    - rise Rising hot list\n    - city City hot list\n    - total Total hot list\n- snapshot_time: Snapshot time\n- start_date: Snapshot start time\n- end_date: Snapshot end time\n- keyword: Hot search term\n### Return:\n- Hot category list",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Billboard-API/fetch_hot_category_list_api_v1_douyin_billboard_fetch_hot_category_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/billboard/fetch_hot_category_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

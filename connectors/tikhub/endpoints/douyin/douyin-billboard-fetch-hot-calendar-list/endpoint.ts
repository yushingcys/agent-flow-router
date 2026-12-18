// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Billboard: Fetch activity calendar",
        summary: "Fetch activity calendar",
        description:
            "### Purpose:\n- Get the activity calendar\n### Parameters:\n- city_code: City code, get from city list, empty for all\n- category_code: Hot list category code, get from hot list category, empty for all\n- end_date: Snapshot end time format 10 digit timestamp\n- start_date: Snapshot start time format 10 digit timestamp\n### Return:\n- Activity calendar",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Billboard-API/fetch_hot_calendar_list_api_v1_douyin_billboard_fetch_hot_calendar_list_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/billboard/fetch_hot_calendar_list",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

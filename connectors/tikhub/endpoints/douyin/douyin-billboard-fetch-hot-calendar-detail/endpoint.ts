// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Billboard: Fetch activity calendar detail",
        summary: "Fetch activity calendar detail",
        description:
            "### Purpose:\n- Get the activity calendar details\n### Parameters:\n- calendar_id: Activity id\n### Return:\n- Activity calendar details",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Billboard-API/fetch_hot_calendar_detail_api_v1_douyin_billboard_fetch_hot_calendar_detail_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/billboard/fetch_hot_calendar_detail",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

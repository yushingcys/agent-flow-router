// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Creator: Get creator activity list",
        summary: "Get creator activity list",
        description:
            "### Purpose:\n- Get Douyin creator activity list data\n### Parameters:\n- start_time: Start timestamp\n- end_time: End timestamp\n### Return:\n- Creator activity list data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Creator-API/fetch_creator_activity_list_api_v1_douyin_creator_fetch_creator_activity_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/creator/fetch_creator_activity_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get daren top videos",
        summary: "Get daren top videos",
        description:
            "### Purpose:\n- Get daren's top video list in a specified time range\n### Parameters:\n- user_id: Douyin uid (numeric, e.g. \"3100268042915212\")\n- start_date: Start date, format YYYYMMDD\n- end_date: End date, format YYYYMMDD\n### Note:\n- **Date range must not exceed 30 days**, otherwise the API will return an error\n### Return:\n- Daren's top video list (play count, like count, etc.)",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_daren_great_user_top_video_api_v1_douyin_index_fetch_daren_great_user_top_video_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_daren_great_user_top_video",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Get user following list",
        summary: "Get user following list",
        description:
            "### Purpose:\n- Get user following list\n- When requesting for the first time, pass `0` for max_time, pass `2` for source_type, and an empty fans list will be returned, which contains max_time, then pass the max_time returned by the previous request for paging each time, pass `1` for source_type, you can get the fans list.\n- If you do not request according to the above method, it may cause the returned data to contain duplicate data.\n\n### Parameters:\n- sec_user_id: User sec_user_id\n- max_time: Maximum timestamp, default is 0, get from the returned data later, used for paging.\n- count: Number, default is 20, it is recommended to keep it unchanged.\n- source_type: Source type, default is `1`, use `2` as the source type for the first request, and then use `1` as the source type for the subsequent request.\n### Return:\n- Following list",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_user_following_list_api_v1_douyin_web_fetch_user_following_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/web/fetch_user_following_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

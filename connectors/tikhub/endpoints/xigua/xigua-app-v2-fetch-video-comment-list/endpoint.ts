// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xigua App V2: Video comment list",
        summary: "Video comment list",
        description:
            "### Purpose:\n- Video comment list\n### Parameters:\n- item_id: Video id\n- offset: Offset, pass 0 for the first request, pass the offset returned by the previous request for subsequent requests\n- count: Quantity, default 20, it is recommended to keep the default.\n### Return:\n- Comment list",
        docsUrl:
            "https://api.tikhub.io/#/Xigua-App-V2-API/fetch_video_comment_list_api_v1_xigua_app_v2_fetch_video_comment_list_get",
        categories: ["xigua"],
    },
    request: {
        method: "GET",
        path: "/api/v1/xigua/app/v2/fetch_video_comment_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Douyin live room danmaku parameters",
        summary: "Douyin live room danmaku parameters",
        description:
            "### Purpose:\n- Douyin live room danmaku parameters\n### Parameters:\n- room_id: Live room id\n- user_unique_id: User unique ID\n\n### Return:\n- Danmaku parameter data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_live_im_fetch_api_v1_douyin_web_fetch_live_im_fetch_get",
        categories: ["douyin"],
    },
    request: { method: "GET", path: "/api/v1/douyin/web/fetch_live_im_fetch" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

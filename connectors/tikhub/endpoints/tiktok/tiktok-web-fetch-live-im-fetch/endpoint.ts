// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: tiktok live room danmaku parameters",
        summary: "tiktok live room danmaku parameters",
        description:
            "### Purpose:\n- TikTok live room danmaku parameters\n### Parameters:\n- room_id: Live room id\n- user_unique_id: User unique ID (optional)\n- resp_content_type: Response format, protobuf (default) or json\n\n### Return:\n- Danmaku parameter data",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_live_im_fetch_api_v1_tiktok_web_fetch_live_im_fetch_get",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/api/v1/tiktok/web/fetch_live_im_fetch" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Generate barrage xb signature",
        summary: "Generate barrage xb signature",
        description:
            "### Purpose:\n- Generate danmu xb signature\n### Parameters:\n- user_agent: User browser agent\n- room_id: Room ID\n- user_unique_id: User unique ID\n### Return:\n- Danmu xb signature",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/generate_wss_xb_signature_api_v1_douyin_web_generate_wss_xb_signature_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/web/generate_wss_xb_signature",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

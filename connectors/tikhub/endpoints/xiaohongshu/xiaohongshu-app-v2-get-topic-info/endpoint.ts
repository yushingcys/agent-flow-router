// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu App V2: Get topic info",
        summary: "Get topic info",
        description:
            '### Purpose:\n- Get topic detail info, including topic name, view count, discussion count, share info, etc.\n### ⚠️ Billing Notice:\n- If a wrong or non-existent topic page ID is passed, the endpoint still responds normally, but the `data` field will contain an upstream "service error" message. Such requests **will still be billed as normal**. Please make sure the parameters are valid before calling.\n### Parameters:\n- page_id: Topic page ID (required), e.g. "5c1cc866febed9000184b7c1"\n- source: Source, default "normal"\n- note_id: Source note ID, pass when jumping from note to topic (optional)\n### Return:\n- Topic detail data, including page_info (name/view count/discussion count), tabs, share_info, etc.',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-App-V2-API/get_topic_info_api_v1_xiaohongshu_app_v2_get_topic_info_get",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/xiaohongshu/app_v2/get_topic_info",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});

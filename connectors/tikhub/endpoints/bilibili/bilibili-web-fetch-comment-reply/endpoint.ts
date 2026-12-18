// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Web: Get reply to the specified comment",
        summary: "Get reply to the specified comment",
        description:
            "### Purpose:\n- Get reply to the specified comment\n### Parameters:\n- bv_id: Video id\n- pn: Page number\n- rpid: Reply id\n### Return:\n- Reply of the specified comment",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Web-API/fetch_collect_folders_api_v1_bilibili_web_fetch_comment_reply_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/web/fetch_comment_reply",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

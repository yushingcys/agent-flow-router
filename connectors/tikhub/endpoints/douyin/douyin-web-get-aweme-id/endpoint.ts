// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Extract single video id",
        summary: "Extract single video id",
        description:
            "### Purpose:\n- Extract single video id\n### Parameters:\n- url: Video link\n### Return:\n- Video id",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/get_aweme_id_api_v1_douyin_web_get_aweme_id_get",
        categories: ["douyin"],
    },
    request: { method: "GET", path: "/api/v1/douyin/web/get_aweme_id" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

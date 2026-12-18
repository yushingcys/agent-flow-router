// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Extract webcast id",
        summary: "Extract webcast id",
        description:
            "### Purpose:\n- Extract list webcast id\n### Parameters:\n- url: Room link\n### Return:\n- Room id",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/get_webcast_id_api_v1_douyin_web_get_webcast_id_get",
        categories: ["douyin"],
    },
    request: { method: "GET", path: "/api/v1/douyin/web/get_webcast_id" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

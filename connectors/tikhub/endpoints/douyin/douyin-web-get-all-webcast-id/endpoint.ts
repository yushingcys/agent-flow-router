// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Extract list webcast id",
        summary: "Extract list webcast id",
        description:
            "### Purpose:\n- Extract list webcast id\n### Parameters:\n- url: Room link list (supports up to 20 links)\n### Return:\n- Room id list",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/get_all_webcast_id_api_v1_douyin_web_get_all_webcast_id_post",
        categories: ["douyin"],
    },
    request: { method: "POST", path: "/api/v1/douyin/web/get_all_webcast_id" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

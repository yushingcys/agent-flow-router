// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Extract single user id",
        summary: "Extract single user id",
        description:
            "### Purpose:\n- Extract single user id\n### Parameters:\n- url: User homepage link\n### Return:\n- User sec_user_id",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/get_sec_user_id_api_v1_douyin_web_get_sec_user_id_get",
        categories: ["douyin"],
    },
    request: { method: "GET", path: "/api/v1/douyin/web/get_sec_user_id" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

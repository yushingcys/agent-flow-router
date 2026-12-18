// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Extract list user sec_user_id",
        summary: "Extract list user sec_user_id",
        description:
            "### Purpose:\n- Extract list user id\n### Parameters:\n- url: User homepage link (Support up to 10 links)\n### Return:\n- If the sec_user_id is successfully obtained, the sec_user_id is returned, otherwise the original input link is returned, and the reason why the sec_user_id cannot be obtained can be manually verified later.",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/get_all_sec_user_id_api_v1_tiktok_web_get_all_sec_user_id_post",
        categories: ["tiktok"],
    },
    request: { method: "POST", path: "/api/v1/tiktok/web/get_all_sec_user_id" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

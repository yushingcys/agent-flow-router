// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Encrypt Douyin uid to user_id",
        summary: "Encrypt Douyin uid to user_id",
        description:
            "### Purpose:\n- Convert a Douyin uid (numeric) to the encrypted user_id used internally by Douyin Index API\n- The daren-related endpoints already handle this conversion automatically,\n  so you usually do NOT need to call this endpoint manually\n- Only useful for debugging or when you need the encrypted user_id directly\n### Parameters:\n- uid: Douyin uid, numeric string\n### Return:\n- uid: Original input uid\n- user_id: Encrypted user_id",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_encrypt_user_id_api_v1_douyin_index_fetch_encrypt_user_id_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/index/fetch_encrypt_user_id",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

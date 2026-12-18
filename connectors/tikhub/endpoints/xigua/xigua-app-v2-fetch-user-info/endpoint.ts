// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xigua App V2: Personal information",
        summary: "Personal information",
        description:
            "### Purpose:\n- Personal information\n### Parameters:\n- user_id: User id\n### Return:\n- Personal information",
        docsUrl:
            "https://api.tikhub.io/#/Xigua-App-V2-API/fetch_user_info_api_v1_xigua_app_v2_fetch_user_info_get",
        categories: ["xigua"],
    },
    request: { method: "GET", path: "/api/v1/xigua/app/v2/fetch_user_info" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

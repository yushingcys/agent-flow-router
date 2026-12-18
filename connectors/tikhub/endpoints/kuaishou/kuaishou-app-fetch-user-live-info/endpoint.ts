// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou App: Get user live info",
        summary: "Get user live info",
        description:
            "### Purpose:\n- Get user live info\n### Parameters:\n- user_id: User ID, this API only supports user ID, not user eid, that is, the input must be a pure digital ID.\n- user_id can be obtained from the get single user data interface.\n### Returns:\n- Live info",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-App-API/fetch_user_live_info_api_v1_kuaishou_app_fetch_user_live_info_get",
        categories: ["kuaishou"],
    },
    request: {
        method: "GET",
        path: "/api/v1/kuaishou/app/fetch_user_live_info",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

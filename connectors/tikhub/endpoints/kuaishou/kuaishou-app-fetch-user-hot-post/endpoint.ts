// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou App: Get user hot post data",
        summary: "Get user hot post data",
        description:
            "### Purpose:\n- Get user hot post data\n### Parameters:\n- user_id: User ID, this API only supports user ID, not user eid, that is, the input must be a pure digital ID.\n- user_id can be obtained from the get single user data interface.\n- pcursor: Post cursor, empty for the first request, and use the pcursor value in the returned response for subsequent requests.\n### Returns:\n- Post data",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-App-API/fetch_user_hot_post_api_v1_kuaishou_app_fetch_user_hot_post_get",
        categories: ["kuaishou"],
    },
    request: {
        method: "GET",
        path: "/api/v1/kuaishou/app/fetch_user_hot_post",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

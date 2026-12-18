// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou App: User video list V2",
        summary: "User video list V2",
        description:
            "### Purpose:\n- User video list V2\n- This API is more expensive, but more stable, please check the price list in the user background for specific prices.\n### Parameters:\n- user_id: User ID, this API only supports user ID, not user eid, that is, the input must be a pure digital ID.\n- user_id can be obtained from the get single user data interface.\n- pcursor: Video cursor, empty for the first request, and use the pcursor value in the returned response for subsequent requests.\n- sort: Sort type, latest (default) / hot.\n### Returns:\n- Videos data",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-App-API/fetch_user_post_v2_api_v1_kuaishou_app_fetch_user_post_v2_get",
        categories: ["kuaishou"],
    },
    request: { method: "GET", path: "/api/v1/kuaishou/app/fetch_user_post_v2" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});

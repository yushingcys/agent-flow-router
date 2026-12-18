// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou App: Get single user data V2",
        summary: "Get single user data V2",
        description:
            '### Purpose:\n- Fetch single user data V2\n- This API is more expensive, but more stable, please check the price list in the user background for specific prices.\n### Parameters:\n- user_id: Supports `eid` or `userId`, `eid` is part of the user profile link, and `user_id` can be obtained from different interfaces.\n- Both user IDs can be used, here are examples of the two user IDs, both of which point to the same user:\n    - eid = "3xz63mn6fngqtiq"\n    - userId = "228905802"\n### Returns:\n- User data',
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-App-API/fetch_one_user_v2_api_v1_kuaishou_app_fetch_one_user_v2_get",
        categories: ["kuaishou"],
    },
    request: { method: "GET", path: "/api/v1/kuaishou/app/fetch_one_user_v2" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});

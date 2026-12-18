// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou Web: Fetch user live replay",
        summary: "Fetch user live replay",
        description:
            "### Purpose:\n- Fetch user live replay\n- Note: This API requires the user's eid, which can be extracted from the user's profile URL.\n- For example: In the URL https://www.kuaishou.com/profile/3xz63mn6fngqtiq, the eid is 3xz63mn6fngqtiq.\n- Note: Querying with uid (pure numeric user ID) is not supported.\n### Parameters:\n- user_id: User ID\n- pcursor: Post cursor, empty for the first request, and use the pcursor value in the returned response for subsequent requests.\n### Returns:\n- User live replay list",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-Web-API/fetch_user_live_replay_api_v1_kuaishou_web_fetch_user_live_replay_get",
        categories: ["kuaishou"],
    },
    request: {
        method: "GET",
        path: "/api/v1/kuaishou/web/fetch_user_live_replay",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});

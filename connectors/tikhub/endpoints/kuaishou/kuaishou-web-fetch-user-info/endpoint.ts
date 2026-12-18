// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Kuaishou Web: Fetch user info",
        summary: "Fetch user info",
        description:
            "### Purpose:\n    - Fetch user info\n    - Note: This API requires the user's eid, which can be extracted from the user's profile URL.\n    - For example: In the URL https://www.kuaishou.com/profile/3xz63mn6fngqtiq, the eid is 3xz63mn6fngqtiq.\n    - Note: Querying with uid (pure numeric user ID) is not supported.\n    - Note: Please set the timeout to more than 30 seconds when making requests to this API, otherwise it may cause the client to not receive the response in time and result in billing.\n    - Due to the special nature of risk control for this API, we try to keep it stable, but we still cannot guarantee 100% stability. If you encounter a request failure, please try again later.\n    - It is recommended to keep retrying until successful, and set the timeout to more than 30 seconds.\n    ### Parameters:\n    - user_id: User ID\n    ### Returns:\n    - User info, including nickname, avatar, number of followers, number of followings, number",
        docsUrl:
            "https://api.tikhub.io/#/Kuaishou-Web-API/fetch_user_info_api_v1_kuaishou_web_fetch_user_info_get",
        categories: ["kuaishou"],
    },
    request: { method: "GET", path: "/api/v1/kuaishou/web/fetch_user_info" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});

// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get username change count",
        summary: "Get username change count",
        description:
            "### Purpose:\n- Get the number of times an Instagram user has changed their username\n### Parameters:\n- username: Instagram username (required)\n### Return:\n- username: Instagram username\n- former_username_count: Number of username changes (a non-negative integer)\n- has_former_usernames: Whether the username has changed; true when the count is greater than 0 and false when it is 0\n### Note:\n- Only the change count is provided, not individual former usernames or change dates\n- A successfully retrieved count of 0 is still a billable result, not an empty list\n- An error is returned when the count cannot be retrieved; an unknown count is not treated as 0",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_user_former_usernames_api_v1_instagram_v3_get_user_former_usernames_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v3/get_user_former_usernames",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});

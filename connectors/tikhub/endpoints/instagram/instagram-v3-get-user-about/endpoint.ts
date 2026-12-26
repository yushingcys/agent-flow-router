// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get user about info",
        summary: "Get user about info",
        description:
            "### Purpose:\n- Get Instagram user's About This Account information\n- Including account creation date, location, etc.\n### Parameters:\n- username: Instagram username (required)\n### Return:\n- Account creation date\n- Account location/country\n- Use `get_user_former_usernames` to query the username change count; individual former usernames and change dates are not provided\n- Other account related info",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_user_about_api_v1_instagram_v3_get_user_about_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v3/get_user_about" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});

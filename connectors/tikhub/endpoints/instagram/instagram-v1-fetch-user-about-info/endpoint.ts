// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V1: Get user about info",
        summary: "Get user about info",
        description:
            '### Purpose:\n- Get user\'s "About This Account" information\n- Contains account creation date, location, verification status and more\n### Parameters:\n- user_id: Instagram user ID (numeric format)\n### Return:\n- `status`: Request status\n- `user_id`: User ID\n- `username`: Username\n- `profile_pic_url`: Profile picture URL\n- `is_verified`: Whether verified\n- `date_joined`: Account creation date (e.g., "June 2012")\n- `account_based_in`: Account location (e.g., "United States")\n- `verified_date`: Verification date (e.g., "August 2017", None if not verified)',
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V1-API/fetch_user_about_info_api_v1_instagram_v1_fetch_user_about_info_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v1/fetch_user_about_info",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

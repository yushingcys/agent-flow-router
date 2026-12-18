// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V1: Get user data by user ID V2",
        summary: "Get user data by user ID V2",
        description:
            "### Purpose:\n- Get user data by Instagram user ID with more details\n### Parameters:\n- user_id: Instagram user ID\n### Return:\n- User information object with bio_links, hd_profile_pic_url_info and more",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V1-API/fetch_user_info_by_id_v2_api_v1_instagram_v1_fetch_user_info_by_id_v2_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v1/fetch_user_info_by_id_v2",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

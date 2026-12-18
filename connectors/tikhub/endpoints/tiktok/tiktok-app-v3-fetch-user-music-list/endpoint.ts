// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Get user music list data",
        summary: "Get user music list data",
        description:
            "### Purpose:\n- Get user music list data\n### Parameters:\n- sec_uid: User sec_uid\n- cursor: Cursor, used for paging, the first page is 0, the second page is the cursor value in the first response.\n- count: Number",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_user_music_list_api_v1_tiktok_app_v3_fetch_user_music_list_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_user_music_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

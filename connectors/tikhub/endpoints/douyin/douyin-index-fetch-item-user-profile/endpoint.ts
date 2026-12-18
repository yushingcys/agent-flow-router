// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get video audience profile",
        summary: "Get video audience profile",
        description:
            "### Purpose:\n- Get the audience portrait for a video\n### Parameters:\n- item_id: Video ID (Douyin aweme id, numeric string)\n- start_date/end_date: Date range in YYYYMMDD\n### Return:\n- Audience gender, age, region, interest distributions and other portrait data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_item_user_profile_api_v1_douyin_index_fetch_item_user_profile_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_item_user_profile",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

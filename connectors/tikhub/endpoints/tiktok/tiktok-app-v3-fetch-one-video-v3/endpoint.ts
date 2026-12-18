// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub TikTok App V3: Get single video data V3 (support country parameter)",
        summary: "Get single video data V3 (support country parameter)",
        description:
            "### Purpose:\n- Get single video data V3\n### Parameters:\n- aweme_id: Video id\n- region: Country code, default is US, supports ISO 3166-1 alpha-2 country codes, such as: US, GB, FR, DE, IN, JP, etc.\n- Note: Some videos may not be available in certain countries/regions, setting the region parameter can try to get the video data for that country/region.\n### Return:\n- Video data",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_one_video_v3_api_v1_tiktok_app_v3_fetch_one_video_v3_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_one_video_v3",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

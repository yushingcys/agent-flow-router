// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Ads: Get trending hashtag list",
        summary: "Get trending hashtag list",
        description:
            "### Purpose:\n- Get the trending hashtag ranking from the Trends section of TikTok Creative Center\n- Switch by country/region to discover trending topics across markets\n\n### Parameters:\n- time_range: Time range in days, one of 7 / 30 / 90, default 7\n- country_code: Country code, default US (see /get_location_list for options)\n- page: Page number, default 1\n- limit: Items per page, default 20\n- industry_id: First-level industry ID (optional), filters hashtags by industry; omit for all industries. Options:\n  - 10000000000: Education\n  - 11000000000: Vehicle & Transportation\n  - 12000000000: Baby, Kids & Maternity\n  - 13000000000: Financial Services\n  - 14000000000: Beauty & Personal Care\n  - 15000000000: Tech & Electronics\n  - 16000000000: Appliances\n  - 17000000000: Travel\n  - 18000000000: Household Products\n  - 19000000000: Pets\n  - 20000000000: Apps\n  - 21000000000: Home Improvement\n  - 22000000000: Apparel & Accessories\n  - 23000000000: News & Entertainment\n  - 24000000000: Business Services\n  - 25000000000: Games\n  - 26000000000: Life Services\n  - 27000000000: Food & Beverage\n  - 28000000000: Sports & Outdoor\n  - 29000000000: Health\n- cookie: Custom Cookie string, optional parameter, you can use your own Cookie to get more data\n\n### Note:\n- If you've applied one or more filters and there's no result returned, try adjusting or removing some of them. The TikTok Creator dataset only includes a selection of popular records and may not contain the complete set of data.\n\n### R...",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Ads-API/get_trends_hashtag_list_api_v1_tiktok_ads_get_trends_hashtag_list_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/ads/get_trends_hashtag_list",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

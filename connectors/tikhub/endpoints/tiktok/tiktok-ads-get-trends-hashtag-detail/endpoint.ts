// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Ads: Get trending hashtag detail",
        summary: "Get trending hashtag detail",
        description:
            "### Purpose:\n- Get detailed data of a single trending hashtag from the Trends section\n- Includes popularity curve, related videos, audience age profile, representative countries\n\n### Parameters:\n- hashtag_id: Hashtag ID, obtained from /get_trends_hashtag_list\n- time_range: Time range in days, one of 7 / 30 / 90, default 90 (must match the hashtag's ranking range or data will be empty)\n- country_code: Country code, default US\n- cookie: Custom Cookie string, optional parameter, you can use your own Cookie to get more data\n\n### Note:\n- If you've applied one or more filters and there's no result returned, try adjusting or removing some of them. The TikTok Creator dataset only includes a selection of popular records and may not contain the complete set of data.\n\n### Return Description:\n- `hashtagName`, `publishCnt`, `vv`\n- `popularityCurve`: Popularity trend curve (timestamp / value)\n- `videoList`: Related videos (coverURL / itemID / vid / videoURL)\n- `ageProfile`: Audience age profile (ageLevel / vvPercent)\n- `representativeCountryProfile`: Representative countries (countryCode / countryTgiScore)\n- `industryIDs`: Industry IDs",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Ads-API/get_trends_hashtag_detail_api_v1_tiktok_ads_get_trends_hashtag_detail_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/ads/get_trends_hashtag_detail",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

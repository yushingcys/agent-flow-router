// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Ads: Get search modules config",
        summary: "Get search modules config",
        description:
            "### Purpose:\n- Get the safety/availability config switches of TikTok Creative Center search modules\n- Check whether top ads, keyword, hashtag, sound, creator searches are currently available\n\n### Parameters:\n- cookie: Custom Cookie string, optional parameter, you can use your own Cookie to get more data\n\n### Return Description:\n- `top_ads_search`: Top ads search switch (0/1)\n- `keyword_search`: Keyword search switch (0/1)\n- `hashtag_search`: Hashtag search switch (0/1)\n- `sound_search`: Sound search switch (0/1)\n- `creator_search`: Creator search switch (0/1)\n- `cc_banner_key`: Banner config key",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Ads-API/get_configure_safety_api_v1_tiktok_ads_get_configure_safety_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/ads/get_configure_safety",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

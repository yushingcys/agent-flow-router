// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Ads: Get supported location list",
        summary: "Get supported location list",
        description:
            "### Purpose:\n- Get the list of countries/regions supported by TikTok Creative Center\n- Useful as a reference for the country_code parameter of other endpoints\n\n### Parameters:\n- cookie: Custom Cookie string, optional parameter, you can use your own Cookie to get more data\n\n### Return Description:\n- `country`: Country/region list, each item contains:\n  - `id`: Country/region code (e.g. US, JP)\n  - `value`: Country/region name (e.g. United States)\n  - `label`: Display label",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Ads-API/get_location_list_api_v1_tiktok_ads_get_location_list_post",
        categories: ["tiktok"],
    },
    request: { method: "POST", path: "/api/v1/tiktok/ads/get_location_list" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});

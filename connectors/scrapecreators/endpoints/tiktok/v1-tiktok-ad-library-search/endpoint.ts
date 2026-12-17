// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators TikTok: Ad Library Search",
        summary:
            "Searches TikTok's public Ads Library using either query for a general search or advertiser_name for advertiser-specific results.",
        description:
            "Searches TikTok's public Ads Library using either query for a general search or advertiser_name for advertiser-specific results. Advertiser-name searches resolve the name through TikTok's advertiser typeahead first, then search the selected advertiser entity and return adv_biz_ids on each ad. You can pass adv_biz_ids with advertiser_name to pin the exact advertiser shown in TikTok's See all ads link. TikTok requires the name with the ID and ignores an ID-only search, so provide exactly one of query or advertiser_name. If TikTok has no matching advertiser entity, the API falls back to TikTok's name search. Set keyword_only=true with query to match ad keywords instead of advertiser names; this can return a different set of ads. For newest last-shown ads first, also set sort=last_shown_date,desc. General search can return ads out of the requested order. Omitting sort, ad_type, ad_status, ages, ad_reach, or gender sends the values TikTok's page sends for a new search: create_time,desc, every format, active ads, every age, every audience size, and every gender. TikTok rejects a search that leaves the field out entirely. Set a filter only to narrow the search. Optional start_time and end_time filter ads whose last shown date is within the inclusive interval and must be supplied together; omitting both keeps the rolling 30 days ending at the time of each request. Optional region defaults to all supported countries and filters by the ad's targeting/delivery country, not the advert...",
        docsUrl: "https://docs.scrapecreators.com/v1/tiktok/ad-library/search",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/v1/tiktok/ad-library/search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});

// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/tiktok/ad-library/search inputs. */
export const zQuery = z.object({
    query: z.string().describe(
        "General ad search. Provide either query or advertiser_name, not both.",
    ).optional(),
    advertiser_name: z.string().describe(
        "Advertiser name to resolve through TikTok's typeahead and search by advertiser entity. Falls back to TikTok's name search when no entity matches. Provide either advertiser_name or query, not both.",
    ).optional(),
    adv_biz_ids: z.string().describe(
        "TikTok advertiser business ID from a See all ads link. Use it with advertiser_name to pin the exact advertiser. Required companion: advertiser_name; ID-only searches return 400 because TikTok ignores the ID without the name.",
    ).optional(),
    start_time: z.number().int().describe(
        "Inclusive lower bound for the ad's last shown date; end_time is the inclusive upper bound. Supply start_time and end_time together as positive base-10 safe integers, no greater than 9007199254740991, in Unix seconds (preferred) or milliseconds. Values greater than 9999999999 are interpreted as mi...",
    ).optional(),
    end_time: z.number().int().describe(
        "Inclusive upper bound for the ad's last shown date; start_time is the inclusive lower bound. Supply start_time and end_time together as positive base-10 safe integers, no greater than 9007199254740991, in Unix seconds (preferred) or milliseconds. Values greater than 9999999999 are interpreted as ...",
    ).optional(),
    region: z.string().describe(
        "Filter by the ad's targeting/delivery country, not the advertiser's registration country. Omitted region defaults to all supported countries, not every country worldwide. Values are case-insensitive. Use all, one listed country code, or several codes separated by commas, such as FR,FI. Do not mix...",
    ).optional(),
    sort: z.enum([
        "last_shown_date,desc",
        "last_shown_date,asc",
        "create_time,desc",
        "create_time,asc",
        "impression,desc",
        "impression,asc",
    ]).describe(
        "Sort the ads. An omitted sort is sent as create_time,desc, newest publish time first. last_shown_date,desc is newest last-shown date first. last_shown_date,asc is the oldest last-shown date first. create_time,asc is the oldest publish time first. impression,desc and impression,asc sort by unique ...",
    ).optional(),
    keyword_only: z.boolean().describe(
        "Set true with query to match ad keywords rather than advertiser names. For newest last-shown ads first, also set sort=last_shown_date,desc.",
    ).optional(),
    ad_type: z.enum(["all", "video", "image", "text"]).describe(
        "Ad format. An omitted ad_type is sent as all, every format. video, image, and text match TikTok's format filter. Digits 0, 1, 2, and 3 are accepted for those four values. Any other value returns 400 bad_request.",
    ).optional(),
    ad_status: z.enum(["active", "inactive", "all"]).describe(
        "Delivery status. An omitted ad_status is sent as active, ads TikTok marks as currently delivering. all includes active and inactive. inactive is ads no longer delivering. Digits 0, 1, and 2 are accepted for all, active, and inactive. Any other value returns 400 bad_request.",
    ).optional(),
    ages: z.string().describe(
        "Target age ranges. An omitted ages is sent as all. Otherwise pass one or more of 13-17, 18-24, 25-34, 35-44, 45-54, and 55+, separated by commas. Do not mix all with ranges, and do not repeat a range. Any other value returns 400 bad_request.",
    ).optional(),
    ad_reach: z.string().describe(
        "Estimated audience size. An omitted ad_reach is sent as all. Otherwise pass one or more of 0-10K, 10K-100K, and 100K+, separated by commas. Matching is case-insensitive. Do not mix all with sizes, and do not repeat a size. Any other value returns 400 bad_request.",
    ).optional(),
    gender: z.enum(["all", "female", "male"]).describe(
        "Target gender. An omitted gender is sent as all. Otherwise female or male. Case-insensitive. Any other value returns 400 bad_request.",
    ).optional(),
    cursor: z.string().describe(
        "Opaque cursor returned from the previous response. Repeat the same query or advertiser_name, adv_biz_ids when used, and any explicit start_time, end_time, region, sort, keyword_only, ad_type, ad_status, ages, ad_reach, and gender filters with every returned cursor. Pass the cursor unchanged; it d...",
    ).optional(),
});

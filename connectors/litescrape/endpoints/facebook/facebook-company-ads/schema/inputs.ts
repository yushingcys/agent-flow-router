import { z } from "zod";

/** GET /facebook/company-ads query (https://litescrape.com/docs/facebook-company-ads, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zFacebookCompanyAdsQuery = z.object({
    country: z.string().regex(/^(?:ALL|[A-Z]{2})$/).describe(
        "Two-letter country code, or ALL for all countries. Default 'ALL'.",
    ).optional(),
    status: z.enum(["active", "inactive", "all"]).describe(
        "Show active ads, inactive ads or both. Default 'active'.",
    ).optional(),
    media_type: z.enum([
        "all",
        "image",
        "video",
        "meme",
        "image_and_meme",
        "none",
    ]).describe("Filter by the ad's media format. Default 'all'.").optional(),
    language: z.string().regex(/^[a-zA-Z]{2}$/).describe(
        "Two-letter language code for the ad content.",
    ).optional(),
    start_date: z.string().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/).describe(
        "First day to include, in YYYY-MM-DD format.",
    ).optional(),
    end_date: z.string().regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/).describe(
        "Last day to include, in YYYY-MM-DD format.",
    ).optional(),
    sort_by: z.enum(["impressions", "recent"]).describe(
        "Order by impressions or show the newest ads first. Default 'impressions'.",
    ).optional(),
    next_page_token: z.string().min(100).max(32768).regex(
        /^ct2_[A-Za-z0-9_-]+$/,
    ).describe(
        "Token from the previous page. Keep all search settings the same.",
    ).optional(),
    page_id: z.string().regex(/^[1-9][0-9]{0,19}$/).describe(
        "Numeric advertiser Page ID from Facebook Search Pages. Provide this or a company name.",
    ).optional(),
    company_name: z.string().min(1).max(150).describe(
        "Exact advertiser name. Use page_id if multiple Pages have the same name.",
    ).optional(),
}).strict();

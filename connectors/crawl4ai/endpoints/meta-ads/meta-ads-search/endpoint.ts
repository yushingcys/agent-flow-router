// Mirrors https://api.crawl4ai.com/tools/meta-ads-search, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    active_status: z.string().describe(
        "Which ads: active (running now, the default), inactive " +
            "(stopped) or all.",
    ).optional(),
    country: z.string().describe(
        "Filters: `country`, `active_status` (active, inactive, all), " +
            "`media_type`, `language`, `shown_from`/`shown_to`, `sort_by`. " +
            "Default ALL.",
    ).optional(),
    exact_phrase: z.boolean().describe(
        "true: only ads with the words in this order (the Ad Library's " +
            "exact phrase search); false (the default): ads with any of the " +
            "words.",
    ).optional(),
    language: z.string().describe(
        "Only ads in these languages: two-letter codes, comma-separated " +
            "(en, en,es). Empty: every language.",
    ).optional(),
    limit: z.number().int().min(1).max(200).describe(
        "The most ads returned, 1 to 200 (default 30). Meta shows a " +
            "visitor 30 ads per view and no next page; the tool reads more " +
            "views of the same search to reach more.",
    ).optional(),
    media_type: z.string().describe(
        "all (the default), video, image, meme (an image with text on " +
            "it) or none (text only).",
    ).optional(),
    query: z.string().min(1).describe(
        "`query` is the search text",
    ),
    shown_from: z.string().describe(
        "Only ads shown to people on or after this day, YYYY-MM-DD (the " +
            "Ad Library's impressions by date; an ad that started earlier " +
            "and still ran then counts).",
    ).optional(),
    shown_to: z.string().describe(
        "Only ads shown to people on or before this day, YYYY-MM-DD. " +
            "Use it with shown_from for a window.",
    ).optional(),
    sort_by: z.string().describe(
        "impressions (the most seen first, the default) or newest (the " +
            "newest ads first). More ads than one view holds come from the " +
            "other order too.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 62.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Meta Ad Library Search",
        summary: "Search the ads running on Facebook and Instagram by keyword.",
        description:
            "The ads the Meta Ad Library (Facebook, Instagram, Messenger) " +
            "shows for a keyword search, one row per ad: advertiser page, " +
            "dates, platforms, text, link, button, media, cards; spend and " +
            "impressions for political ads. `query` is the search text; " +
            "`exact_phrase` true finds the words in that order. Filters: " +
            "`country`, `active_status` (active, inactive, all), " +
            "`media_type`, `language`, `shown_from`/`shown_to`, `sort_by`. " +
            "`limit` up to 200: Meta shows a visitor 30 ads per view and no " +
            "next page. No login. 1-6 s; 20-60 s by browser if Facebook " +
            "refuses.",
        docsUrl: "https://crawl4ai.com/tools/meta-ads-search",
        categories: ["ads"],
        notes: [
            "Rows carry: ad_archive_id, ad_url, page_id, page_name, " +
            "page_url, page_likes, is_active, start_date, end_date, " +
            "platforms, display_format, title, body, link_url, " +
            "link_caption, cta, cta_type, images, videos, cards, " +
            "same_creative_ads, impressions, spend, currency, paid_for_by.",
            "Cost in credits ($0.001 each): 1.5 to 6 credits, more for more " +
            "ads, at most 24.5; a request Facebook refuses or answers with " +
            "a check page is free.",
        ],
    },
    endpoint: "/meta-ads/search",
    request: { method: "POST", path: "/tools/meta-ads-search" },
    input: {
        schema: {
            body: zBody.extend({
                limit: zBody.shape.limit.unwrap().default(30),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: ({ data }) => ({
            counts: {
                CREDIT: Math.round(
                    1000 *
                        (Math.min(
                            24.5,
                            6 * Math.ceil(data.input.body.limit / 30),
                        )),
                ),
            },
        }),
    },
});

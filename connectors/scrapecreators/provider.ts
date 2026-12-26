import { defineProvider, presets } from "@shared/core";

/**
 * ScrapeCreators (scrapecreators.com) - real-time public social media data
 * across TikTok, YouTube, Reddit, Instagram, X (Twitter), Facebook, LinkedIn,
 * Threads, Pinterest, Snapchat, Telegram, Spotify, Twitch, GitHub and more.
 * Synchronous JSON REST API against `https://api.scrapecreators.com`, auth via
 * `x-api-key: <SCRAPECREATORS_API_KEY>`.
 *
 * BILLING (design D26/D27). ScrapeCreators bills prepaid credits that never
 * expire (Freelance pack: $47 / 25,000 credits = $0.00188/credit). Most
 * standard read endpoints cost 1 credit per successful request; TikTok
 * audience demographics costs 26 credits; Instagram post comments costs 1
 * credit or 15 credits with `include_replies=true`; AI long-video
 * transcription with `allow_long_transcription=true` costs 10 credits per
 * started minute; a social profile lookup costs 10, a creator email lookup
 * costs 10 when it finds one, and Google company ads with details cost 25.
 *
 * Responses include `credits_charged` (plucked by `usage.consolidate` so the
 * vendor's actual charge settles the run) and `credits_remaining` (stripped by
 * `output.fromResponse` so the operator's credit balance is not leaked).
 * Non-2xx responses cost 0 credits.
 */
export default defineProvider({
    name: "scrapecreators",
    meta: {
        displayName: "ScrapeCreators",
        summary:
            "Real-time public social media data across TikTok, YouTube, Instagram, X, Facebook, LinkedIn, Threads, Spotify, Twitch, GitHub, and more.",
        description:
            "Public social media scraping API across TikTok (including TikTok " +
            "Shop and Ad Library), YouTube, Reddit, Instagram, X (Twitter), " +
            "Facebook (including Meta Ad Library), LinkedIn and Google (both " +
            "including their ad libraries), Threads, Bluesky, Truth Social, " +
            "Pinterest, Snapchat, Telegram, Kwai, Flickr, Cosmos, Twitch, " +
            "Kick, Rumble, Spotify, Apple Music, SoundCloud, GitHub, Amazon " +
            "Shop, and link-in-bio pages - profiles, posts, videos, " +
            "comments, replies, search, trending feeds, ads, and video " +
            "transcripts through one unified API.",
        homepageUrl: "https://scrapecreators.com",
        docsUrl: "https://docs.scrapecreators.com",
        categories: [
            "tiktok",
            "youtube",
            "reddit",
            "instagram",
            "twitter",
            "facebook",
            "linkedin",
            "threads",
            "bluesky",
            "truthsocial",
            "pinterest",
            "snapchat",
            "telegram",
            "kwai",
            "flickr",
            "cosmos",
            "twitch",
            "kick",
            "rumble",
            "spotify",
            "apple-music",
            "soundcloud",
            "github",
            "amazon",
            "people-enrichment",
            "ads",
        ],
        notes: [
            "Most endpoints cost 1 credit per successful call; TikTok " +
            "audience demographics costs 26 credits, Instagram post comments " +
            "costs 15 credits when `include_replies=true`, and AI " +
            "transcription with `allow_long_transcription=true` costs 10 " +
            "credits per started minute.",
            "When returned, `credits_charged` in the vendor response settles " +
            "the exact credit charge; 4xx and 5xx errors settle at $0.",
            "Pass `cache_max_age` on supported endpoints (e.g. `7d`) to read " +
            "cached responses when available.",
        ],
    },
    auth: { inject: presets.auth.header("x-api-key") },
    request: {
        baseUrl: "https://api.scrapecreators.com",
        headers: { Accept: "application/json" },
    },
    timeouts: { requestMs: 60_000, runMs: 65_000 },
    usage: {
        credits: {
            default: {
                label: "ScrapeCreators credits",
                description:
                    "Prepaid ScrapeCreators API credits (Freelance pack: $47 per 25,000 credits = $0.00188/credit).",
            },
        },
        consolidate: ({ data, utils }) => {
            const { value, rest } = utils.json.pluck(
                data.output,
                "$.credits_charged",
            );
            return {
                credits: {
                    ...(typeof value === "number" && Number.isFinite(value) &&
                            value > 0
                        ? { default: value }
                        : {}),
                },
                output: rest,
            };
        },
    },
    output: {
        /** Strip operator account credit balance from responses. */
        fromResponse: ({ data, utils }) =>
            utils.json.pluck(data.output, "$.credits_remaining").rest,
        /** ScrapeCreators errors are JSON `{message?, error?, code?, errorStatus?}`.
         *  Vendor non-2xx is DATA — the engine zero-bills it. */
        fromError: ({ data, utils }) => {
            const texts = [
                utils.json.optionalGet(data.output, "$.message"),
                utils.json.optionalGet(data.output, "$.error_description"),
                utils.json.optionalGet(data.output, "$.error"),
            ];
            const message = texts.find(
                (v) => typeof v === "string" && v !== "",
            );
            const rawCode = utils.json.optionalGet(data.output, "$.code") ??
                utils.json.optionalGet(data.output, "$.error");
            const code = typeof rawCode === "string" && rawCode !== "" &&
                    rawCode !== message
                ? rawCode
                : undefined;
            return {
                message: typeof message === "string"
                    ? message
                    : "ScrapeCreators API error",
                ...(code !== undefined ? { code } : {}),
                raw: data.output,
            };
        },
    },
});

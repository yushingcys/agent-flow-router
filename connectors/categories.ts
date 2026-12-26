import { defineLeafCategories } from "@shared/core";

/**
 * LEAF category registry — the CLOSED vocabulary for `meta.categories`.
 *
 * Endpoints author ONLY these ids; an unknown id fails compilation. Adding a
 * leaf = editing this file in the same PR as the endpoint that needs it.
 *
 * This is the whole taxonomy story in this repo (v1 round-4 model): TOP groups
 * ("Search & SEO"), provider placement, and visibility are HOSTED concerns —
 * the Catalog manifest links leaves under tops at query time; the provider
 * tier is derived from ProviderDocs. Never authored here.
 */
export const LEAF_CATEGORIES = defineLeafCategories([
    {
        id: "web-search",
        displayName: "Web Search",
        description:
            "Search the open web — keyword, neural, and hybrid retrieval.",
    },
    {
        id: "web-scraping",
        displayName: "Web Scraping",
        description: "Fetch and extract clean content from known URLs.",
    },
    {
        id: "browser-automation",
        displayName: "Browser Automation",
        description:
            "Hosted headless browsers an agent drives to navigate and act on sites.",
    },
    {
        id: "virtual-machines",
        displayName: "Virtual Machines",
        description:
            "Persistent Linux machines and sandboxes an agent runs commands and code in.",
    },
    {
        id: "news-search",
        displayName: "News Search",
        description: "Search and monitor news coverage.",
    },
    {
        id: "company-enrichment",
        displayName: "Company Enrichment",
        description:
            "Company data: identity resolution, firmographics, and enrichment.",
    },
    {
        id: "company-news",
        displayName: "Company News",
        description:
            "Company event signals — funding, M&A, leadership, products.",
    },
    {
        id: "company-reviews",
        displayName: "Company Reviews",
        description: "Employee and product review data for companies.",
    },
    {
        id: "funding-data",
        displayName: "Funding Data",
        description: "Fundraising, investors, valuations, and deal activity.",
    },
    {
        id: "embeddings",
        displayName: "Embeddings",
        description: "Convert text and media into vector representations.",
    },
    {
        id: "reranking",
        displayName: "Reranking",
        description: "Order documents by relevance to a query.",
    },
    {
        id: "people-enrichment",
        displayName: "People Enrichment",
        description:
            "Person data: profiles, contact discovery, and enrichment.",
    },
    {
        id: "linkedin",
        displayName: "LinkedIn",
        description: "LinkedIn data: profiles, jobs, posts, and companies.",
    },
    {
        id: "instagram",
        displayName: "Instagram",
        description: "Instagram data: profiles, posts, and hashtags.",
    },
    {
        id: "twitter",
        displayName: "X (Twitter)",
        description: "X (Twitter) data: tweets, profiles, and searches.",
    },
    {
        id: "youtube",
        displayName: "YouTube",
        description:
            "YouTube data: videos, transcripts, comments, and channels.",
    },
    {
        id: "maps",
        displayName: "Maps & Local",
        description:
            "Maps and local-places data: businesses, reviews, and points of interest.",
    },
    {
        id: "amazon",
        displayName: "Amazon",
        description:
            "Amazon data: products, reviews, search results, and sellers.",
    },
    {
        id: "facebook",
        displayName: "Facebook",
        description:
            "Facebook data: pages, groups, events, ads, posts, and reviews.",
    },
    {
        id: "google-shopping",
        displayName: "Google Shopping",
        description: "Google Shopping data: products, prices, and sellers.",
    },
    {
        id: "temu",
        displayName: "Temu",
        description: "Temu data: products, prices, and search results.",
    },
    {
        id: "tiktok-shop",
        displayName: "TikTok Shop",
        description: "TikTok Shop data: products, reviews, and sellers.",
    },
    {
        id: "1688",
        displayName: "1688",
        description: "1688 data: wholesale listings, offers, and prices.",
    },
    {
        id: "autozone",
        displayName: "AutoZone",
        description:
            "AutoZone data: products, category listings, and vehicle fitment.",
    },
    {
        id: "bestbuy",
        displayName: "Best Buy",
        description:
            "Best Buy data: products, prices, and online and in-store availability.",
    },
    {
        id: "cvs",
        displayName: "CVS",
        description: "CVS data: products, prices, and availability.",
    },
    {
        id: "etsy",
        displayName: "Etsy",
        description: "Etsy data: active marketplace listings and prices.",
    },
    {
        id: "homedepot",
        displayName: "Home Depot",
        description: "Home Depot data: products, prices, and specifications.",
    },
    {
        id: "kroger",
        displayName: "Kroger",
        description: "Kroger data: products, prices, and availability.",
    },
    {
        id: "lazada",
        displayName: "Lazada",
        description: "Lazada data: products, category listings, and prices.",
    },
    {
        id: "meijer",
        displayName: "Meijer",
        description: "Meijer data: products, prices, and availability.",
    },
    {
        id: "adidas",
        displayName: "Adidas",
        description: "Adidas data: products, prices, and search results.",
    },
    {
        id: "macys",
        displayName: "Macy's",
        description: "Macy's data: products, prices, and search results.",
    },
    {
        id: "nike",
        displayName: "Nike",
        description: "Nike data: products, prices, and search results.",
    },
    {
        id: "nordstrom",
        displayName: "Nordstrom",
        description: "Nordstrom data: products, category listings, and prices.",
    },
    {
        id: "segari",
        displayName: "Segari",
        description: "Segari data: products, prices, and availability.",
    },
    {
        id: "shopee",
        displayName: "Shopee",
        description: "Shopee data: products, prices, and search results.",
    },
    {
        id: "stockx",
        displayName: "StockX",
        description:
            "StockX data: resale listings, bids, asks, and search results.",
    },
    {
        id: "shein",
        displayName: "Shein",
        description: "Shein data: products, prices, and variants.",
    },
    {
        id: "walmart",
        displayName: "Walmart",
        description: "Walmart data: products, reviews, and prices.",
    },
    {
        id: "watsons",
        displayName: "Watsons",
        description: "Watsons data: products, category listings, and prices.",
    },
    {
        id: "zepto",
        displayName: "Zepto",
        description: "Zepto data: products, prices, and availability.",
    },
    {
        id: "aliexpress",
        displayName: "AliExpress",
        description: "AliExpress data: products, prices, and search results.",
    },
    {
        id: "asos",
        displayName: "ASOS",
        description: "ASOS data: products, prices, and search results.",
    },
    {
        id: "barnes-and-noble",
        displayName: "Barnes & Noble",
        description: "Barnes & Noble data: books, prices, and search results.",
    },
    {
        id: "costco",
        displayName: "Costco",
        description: "Costco data: products, prices, and search results.",
    },
    {
        id: "ikea",
        displayName: "IKEA",
        description: "IKEA data: products, prices, and search results.",
    },
    {
        id: "mercari",
        displayName: "Mercari",
        description: "Mercari data: listings, prices, and search results.",
    },
    {
        id: "napa",
        displayName: "NAPA",
        description: "NAPA Auto Parts data: parts, prices, and availability.",
    },
    {
        id: "newegg",
        displayName: "Newegg",
        description: "Newegg data: products, prices, and search results.",
    },
    {
        id: "sams-club",
        displayName: "Sam's Club",
        description:
            "Sam's Club data: products, member prices, and search results.",
    },
    {
        id: "trader-joes",
        displayName: "Trader Joe's",
        description: "Trader Joe's data: products, prices, and search results.",
    },
    {
        id: "wayfair",
        displayName: "Wayfair",
        description: "Wayfair data: products, prices, and search results.",
    },
    {
        id: "whole-foods",
        displayName: "Whole Foods",
        description: "Whole Foods data: products, prices, and search results.",
    },
    {
        id: "ai-search",
        displayName: "AI Search",
        description:
            "AI search engines: Gemini, ChatGPT web search, Google AI Mode.",
    },
    {
        id: "flights",
        displayName: "Flights",
        description: "Flight data: fares, schedules, and routes.",
    },
    {
        id: "hotels",
        displayName: "Hotels",
        description: "Hotel data: room rates, availability, and guest reviews.",
    },
    {
        id: "car-rentals",
        displayName: "Car Rentals",
        description: "Rental car data: vehicles, prices, and availability.",
    },
    {
        id: "jobs",
        displayName: "Jobs",
        description: "Job listings and hiring data.",
    },
    {
        id: "reddit",
        displayName: "Reddit",
        description: "Reddit data: posts, comments, and communities.",
    },
    {
        id: "snapchat",
        displayName: "Snapchat",
        description: "Snapchat data: profiles, stories, and spotlight videos.",
    },
    {
        id: "tiktok",
        displayName: "TikTok",
        description:
            "TikTok data: videos, profiles, comments, and search results.",
    },
    {
        id: "agents",
        displayName: "Agents",
        description:
            "Hosted multi-step research agents that plan, search, and synthesize.",
    },
    {
        // The GENERATIVE leaves: every other id above names data that
        // already exists somewhere and is retrieved. These name an artifact
        // the call creates.
        id: "video-generation",
        displayName: "Video Generation",
        description:
            "Generate video from a text prompt, a still image, or reference " +
            "clips.",
    },
    {
        id: "3d-generation",
        displayName: "3D Generation",
        description:
            "Generate production 3D meshes from text prompts and photos.",
    },
    {
        id: "image-generation",
        displayName: "Image Generation",
        description:
            "Generate images, including text-to-image, editing, and more.",
    },
    {
        id: "image-enhancement",
        displayName: "Image Enhancement",
        description:
            "Improve existing images: upscaling, denoise, sharpening, " +
            "restoration, relighting, and background removal.",
    },
    {
        id: "video-enhancement",
        displayName: "Video Enhancement",
        description:
            "Improve existing video: upscaling, denoise, deinterlacing, " +
            "frame interpolation, colorization, and SDR to HDR.",
    },
    {
        id: "music-generation",
        displayName: "Music Generation",
        description:
            "Generate music, including full tracks from natural language, and more.",
    },
    {
        id: "speech",
        displayName: "Speech",
        description:
            "Work with voice, including text-to-speech, transcription, dialogue, and more.",
    },
    {
        id: "audio",
        displayName: "Audio Tools",
        description:
            "Generate and process audio, including sound effects, noise removal, and more.",
    },
    {
        id: "podcasts",
        displayName: "Podcasts",
        description:
            "Podcast data: shows, episodes, transcripts, charts, guests, and sponsors.",
    },
    {
        // The first RESOURCE-backed leaves (add-resource-lifecycle-saperly):
        // real phone numbers owned by the workspace, with AI personas
        // answering and placing calls.
        id: "agentic-phone",
        displayName: "Agentic Phone",
        description:
            "Real phone numbers for AI agents — provision numbers, place " +
            "and answer calls with an AI persona, transcripts and " +
            "recordings.",
    },
    {
        id: "meetings",
        displayName: "Meetings",
        description:
            "Meeting bots that join Zoom, Meet, Teams and Webex calls to " +
            "record and transcribe them.",
    },
    {
        id: "sms",
        displayName: "SMS",
        description: "Send and receive SMS from owned phone numbers.",
    },
    {
        id: "agentic-email",
        displayName: "Agentic Email",
        description:
            "Email inboxes owned by AI agents - send, receive, reply, " +
            "threads, drafts, and custom sending domains.",
    },
    {
        id: "agentic-messaging",
        displayName: "Agentic Messaging",
        description:
            "Chat with people as an AI agent on messaging apps such as " +
            "iMessage and Telegram.",
    },
    {
        id: "token-prices",
        displayName: "Token Prices",
        description:
            "Tools to pull token prices, including current and historical, across chains, and more.",
    },
    {
        id: "derivatives",
        displayName: "Derivatives & Perps",
        description:
            "Tools to pull crypto derivatives data, including perpetual funding, open interest, liquidations, options, and more.",
    },
    {
        id: "onchain-data",
        displayName: "On-chain Data",
        description:
            "Tools to pull on-chain data, including RPC access, indexers, analytics, and more.",
    },
    {
        id: "defi",
        displayName: "DeFi",
        description:
            "Tools to pull DeFi data, including protocol TVL, DEX volumes, fees, and more.",
    },
    {
        id: "yields",
        displayName: "Yields",
        description:
            "Tools to pull yield data, including pool APYs, historical rates, and more.",
    },
    {
        id: "prediction-markets",
        displayName: "Prediction Markets",
        description:
            "Tools to pull prediction market data, including Polymarket and Kalshi prices, volume, open interest, and more.",
    },
    {
        id: "crypto-signals",
        displayName: "Market Signals",
        description:
            "Tools to pull crypto market signals, including sentiment indexes, technical indicators, project scores, and more.",
    },
    {
        id: "model-benchmarks",
        displayName: "Model Benchmarks",
        description:
            "Independent AI model benchmarks: quality, speed, price, and arena rankings.",
    },
    {
        id: "web-extraction",
        displayName: "Content Extraction",
        description:
            "Tools to extract page content, including clean markdown from any URL, and more.",
    },
    {
        id: "seo",
        displayName: "SEO",
        description:
            "Tools to analyze search performance, including keywords, backlinks, traffic, and more.",
    },
    {
        id: "geo",
        displayName: "GEO",
        description:
            "Tools to measure visibility in AI answers, including brand mentions, cited pages, prompts, and more.",
    },
    {
        id: "legal-research",
        displayName: "Legal Research",
        description:
            "Primary law: statutes, regulations, court rules, constitutions, " +
            "and the citations between them.",
    },
    {
        id: "app-stores",
        displayName: "App Stores",
        description:
            "Tools to pull data from app stores, including Apple App Store " +
            "and Google Play listings, rankings, reviews, and more.",
    },
    {
        id: "image-search",
        displayName: "Image Search",
        description:
            "Tools to search the web for images, including from text or image " +
            "input, and more.",
    },
    {
        id: "video-search",
        displayName: "Video Search",
        description:
            "Tools to search the web for videos, including from a text query, " +
            "and more.",
    },
    {
        id: "equities",
        displayName: "Stocks & Funds",
        description:
            "Tools to pull public market data, including quotes, fundamentals, " +
            "earnings, screeners, and more.",
    },
    {
        id: "academic-search",
        displayName: "Academic Search",
        description:
            "Tools to search scholarly sources, including papers, authors, " +
            "citations, and more.",
    },
    {
        id: "events",
        displayName: "Events",
        description:
            "Tools to pull event listings, including concerts, conferences, " +
            "dates, venues, and more.",
    },
    {
        id: "government-data",
        displayName: "Government Data",
        description:
            "Tools to pull public government records, including financial " +
            "disclosures, filings, registries, and more.",
    },
    {
        id: "douyin",
        displayName: "Douyin",
        description:
            "Douyin data: videos, creators, comments, search, and trending lists.",
    },
    {
        id: "kuaishou",
        displayName: "Kuaishou",
        description:
            "Kuaishou data: videos, profiles, comments, and search results.",
    },
    {
        id: "xiaohongshu",
        displayName: "Xiaohongshu",
        description:
            "Xiaohongshu (RedNote) data: notes, creators, comments, and search.",
    },
    {
        id: "weibo",
        displayName: "Weibo",
        description:
            "Weibo data: posts, profiles, comments, and trending topics.",
    },
    {
        id: "wechat",
        displayName: "WeChat",
        description:
            "WeChat data: Official Account articles, Channels videos, and search.",
    },
    {
        id: "bilibili",
        displayName: "Bilibili",
        description:
            "Bilibili data: videos, uploaders, comments, and search results.",
    },
    {
        id: "zhihu",
        displayName: "Zhihu",
        description:
            "Zhihu data: questions, answers, articles, and search results.",
    },
    {
        id: "toutiao",
        displayName: "Toutiao",
        description: "Toutiao data: articles, videos, and trending news.",
    },
    {
        id: "xigua",
        displayName: "Xigua Video",
        description: "Xigua Video data: videos, creators, and search results.",
    },
    {
        id: "pipixia",
        displayName: "Pipixia",
        description:
            "Pipixia data: posts, users, comments, and search results.",
    },
    {
        id: "lemon8",
        displayName: "Lemon8",
        description:
            "Lemon8 data: posts, profiles, topics, and search results.",
    },
    {
        id: "threads",
        displayName: "Threads",
        description:
            "Threads data: posts, profiles, replies, and search results.",
    },
    {
        id: "telegram",
        displayName: "Telegram",
        description: "Telegram data: public channels and their messages.",
    },
    {
        id: "weather",
        displayName: "Weather & Air Quality",
        description:
            "Current conditions, forecasts, and air quality for places worldwide.",
    },
    {
        id: "compliance",
        displayName: "Compliance & KYC",
        description:
            "Sanctions, PEP and adverse-media screening, AML risk, KYB, and regulatory checks.",
    },
    {
        id: "data-validation",
        displayName: "Data Validation",
        description:
            "Validate identifiers and contact data: IBAN, VAT, LEI, email, phone, and wallet addresses.",
    },
    {
        id: "data-processing",
        displayName: "Data Processing",
        description:
            "Parse, clean, convert, and deduplicate structured data and files.",
    },
    {
        id: "text-processing",
        displayName: "Text Processing",
        description:
            "Summarize, translate, classify, extract from, and draft text.",
    },
    {
        id: "developer-tools",
        displayName: "Developer Tools",
        description:
            "Code, config, API, schema, and security utilities for software work.",
    },
    {
        id: "domain-intelligence",
        displayName: "Domain Intelligence",
        description:
            "Domain and website checks: DNS, WHOIS, SSL, uptime, redirects, and tech stack.",
    },
    {
        id: "financial-data",
        displayName: "Financial Data",
        description: "Exchange rates, currency conversion, and stock quotes.",
    },
    {
        id: "reference-data",
        displayName: "Reference Data",
        description:
            "Reference lookups: postal codes, tax and duty rates, holidays, shipping, trade, and weather.",
    },
    {
        id: "github",
        displayName: "GitHub",
        description:
            "GitHub data: repositories, users, issues, and code search.",
    },
    {
        id: "ebay",
        displayName: "eBay",
        description:
            "eBay data: listings, sold items, sellers, and search results.",
    },
    {
        id: "ads",
        displayName: "Ad Libraries",
        description:
            "Advertising transparency data: active ads and creatives by advertiser.",
    },
    {
        id: "real-estate",
        displayName: "Real Estate",
        description: "Property listings, valuations, and agent data.",
    },
    {
        id: "web-traffic",
        displayName: "Web Traffic",
        description: "Website traffic estimates, rankings, and similar sites.",
    },
    {
        id: "hackernews",
        displayName: "Hacker News",
        description: "Hacker News data: stories, comments, and search results.",
    },
    {
        id: "software-reviews",
        displayName: "Software Reviews",
        description:
            "Software product reviews and ratings from review marketplaces.",
    },
    {
        id: "alibaba-com",
        displayName: "Alibaba.com",
        description:
            "Alibaba.com data: wholesale product listings and suppliers.",
    },
    {
        id: "truthsocial",
        displayName: "Truth Social",
        description: "Truth Social data: posts and profiles.",
    },
    {
        id: "social-media",
        displayName: "Social Media",
        description:
            "Social networks, forums, and communities without a category of their own.",
    },
    {
        id: "marketplaces",
        displayName: "Marketplaces",
        description:
            "Online marketplaces and stores without a category of their own.",
    },
    {
        id: "entertainment",
        displayName: "Entertainment",
        description:
            "Video, live streaming, music, film, and fiction platforms.",
    },
    {
        id: "patents",
        displayName: "Patents",
        description: "Patent search: filings, grants, and their metadata.",
    },
    {
        id: "substack",
        displayName: "Substack",
        description: "Substack data: newsletters and their posts.",
    },
    {
        id: "pinterest",
        displayName: "Pinterest",
        description: "Pinterest data: pins, boards, and search results.",
    },
    {
        id: "decision-models",
        displayName: "Decision Models",
        description:
            "Calibrated structured judgments: classify, score, and verify.",
    },
    {
        id: "bluesky",
        displayName: "Bluesky",
        description: "Bluesky data: posts and profiles.",
    },
    {
        id: "twitch",
        displayName: "Twitch",
        description: "Twitch data: channels, videos, clips, and schedules.",
    },
    {
        id: "kick",
        displayName: "Kick",
        description: "Kick data: channels, livestreams, replays, and clips.",
    },
    {
        id: "rumble",
        displayName: "Rumble",
        description:
            "Rumble data: videos, channels, comments, and transcripts.",
    },
    {
        id: "kwai",
        displayName: "Kwai",
        description: "Kwai data: posts and profiles.",
    },
    {
        id: "flickr",
        displayName: "Flickr",
        description: "Flickr data: photos, profiles, and search results.",
    },
    {
        id: "cosmos",
        displayName: "Cosmos",
        description:
            "Cosmos data: posts, collections, profiles, and search results.",
    },
    {
        id: "spotify",
        displayName: "Spotify",
        description:
            "Spotify data: artists, albums, tracks, playlists, and podcasts.",
    },
    {
        id: "apple-music",
        displayName: "Apple Music",
        description:
            "Apple Music data: artists, albums, tracks, and search results.",
    },
    {
        id: "soundcloud",
        displayName: "SoundCloud",
        description: "SoundCloud data: artists and their tracks.",
    },
    {
        id: "presentations",
        displayName: "Presentations & Documents",
        description: "Generate slide decks, documents, and web pages.",
    },
    {
        id: "target",
        displayName: "Target",
        description: "Target data: products, prices, and availability.",
    },
    {
        id: "sprouts",
        displayName: "Sprouts",
        description: "Sprouts data: products, prices, and availability.",
    },
    {
        id: "shopify",
        displayName: "Shopify",
        description:
            "Shopify store data: store profiles, products, prices, and search.",
    },
    {
        id: "slickdeals",
        displayName: "Slickdeals",
        description:
            "Slickdeals data: deals, prices, coupon codes, and comments.",
    },
]);

import { assert, assertEquals } from "@std/assert";
import { compileToOutput } from "../scripts/lib.ts";
import { rankEndpoints } from "./mod.ts";

const { bundle } = await compileToOutput();
const docs = Object.values(bundle.endpoints);

// Realistic agent queries; any listed endpoint in the top 3 counts as a hit.
const EVAL: [string, string[]][] = [
    ["tavily search answer", ["tavily#search"]],
    ["scrape a website to markdown", [
        "firecrawl#scrape",
        "contextdev#web/scrape/markdown",
        "jina#read",
        "tavily#extract",
    ]],
    ["text to speech", [
        "elevenlabs#text-to-speech",
        "fishaudio#text-to-speech",
        "minimax#v1/t2a_v2",
    ]],
    ["linkedin profile", [
        "apify#dev_fusion/linkedin-profile-scraper",
        "tikhub#api/v1/linkedin/web_v2/get_user_profile",
        "contactout#v1/linkedin/enrich/work-email",
        "contactout#v1/linkedin/enrich/personal-email",
    ]],
    ["crypto token price", [
        "defillama#coins/prices/current/{coins}",
        "defillama#free/prices/current/{coins}",
        "surf#dex/token/price",
        "surf#exchange/price",
        "surf#market/price",
    ]],
    ["bitcoin price", [
        "surf#market/price",
        "crawl4ai#coingecko/markets",
        "anyapi#coinmarketcap.listings",
    ]],
    ["google search results", [
        "serpapi#google/search",
        "dataforseo#serp/google-organic",
        "litescrape#google/search",
        "mrscraper#serp/google",
        "cloro#monitor/google",
    ]],
    ["tiktok videos of a user", [
        "tikhub#api/v1/tiktok/web/fetch_user_post",
        "tikhub#api/v1/tiktok/app/v3/fetch_user_post_videos",
        "tikhub#api/v1/tiktok/app/v3/fetch_user_post_videos_v2",
        "tikhub#api/v1/tiktok/app/v3/fetch_user_post_videos_v3",
        "apify#apidojo/tiktok-scraper",
        "everyinfra#tiktok/user_videos",
    ]],
    ["find similar products from a photo", [
        "serpapi#google/lens",
        "apify#johnvc/google-lens-api",
        "anyapi#google.lens",
    ]],
    ["car recall lookup", ["nhtsa#recalls/by-vehicle"]],
    ["vehicle recalls NHTSA", ["nhtsa#recalls/by-vehicle"]],
    ["decode VIN", ["nhtsa#vin/{vin}"]],
    ["firecrawl crawl a site", ["firecrawl#crawl"]],
    ["exa search", ["exa#search"]],
    ["elevenlabs text to speech", ["elevenlabs#text-to-speech"]],
    ["youtube video transcript", [
        "serpapi#youtube/transcript",
        "apify#starvibe/youtube-video-transcript",
        "apify#johnvc/youtubetranscripts",
        "everyinfra#youtube/video_transcript",
    ]],
    ["transcribe audio to text", [
        "elevenlabs#v1/speech-to-text",
        "fishaudio#speech-to-text",
    ]],
    ["upscale an image", ["topaz#image/upscale"]],
    ["create an email inbox", ["agentmail#create-inboxes"]],
    ["backlinks for a domain", [
        "ahrefs#site-explorer/all-backlinks",
        "ahrefs#site-explorer/backlinks-stats",
        "dataforseo#backlinks/backlinks",
        "dataforseo#backlinks/summary",
        "dataforseo#backlinks/domain-pages-summary",
    ]],
    ["instagram profile", [
        "apify#apify/instagram-profile-scraper",
        "serpapi#instagram/profile",
    ]],
    ["reddit posts", ["apify#trudax/reddit-scraper-lite"]],
];

Deno.test("discover returns the expected endpoint in the top 3", () => {
    const misses = EVAL.filter(([query, want]) =>
        !rankEndpoints(docs, query).slice(0, 3).some((doc) =>
            want.includes(doc.id)
        )
    ).map(([query]) => query);
    console.log(
        `top-3 recall ${EVAL.length - misses.length}/${EVAL.length}`,
        misses,
    );
    for (const [, want] of EVAL) {
        for (const id of want) assert(bundle.endpoints[id], id);
    }
    assertEquals(misses, []);
});

Deno.test("discover holds up for a host without the largest provider", () => {
    // everyinfra answers almost anything, so it can hide a ranking that got
    // worse for a host that has no key for it.
    const rest = docs.filter((doc) => doc.provider !== "everyinfra");
    const misses = EVAL.filter(([query, want]) =>
        !rankEndpoints(rest, query).slice(0, 3).some((doc) =>
            want.includes(doc.id)
        )
    ).map(([query]) => query);
    // tikhub calls a user's posts "homepage video"; keywords cannot tell.
    assertEquals(misses.filter((q) => q !== "tiktok videos of a user"), []);
});

Deno.test("discover surfaces a provider named in the query", () => {
    for (const provider of new Set(docs.map((doc) => doc.provider))) {
        assertEquals(rankEndpoints(docs, provider)[0]?.provider, provider);
    }
});

Deno.test("discover spreads generic queries across providers", () => {
    for (const query of ["search", "scrape", "video", "profile", "price"]) {
        const top = rankEndpoints(docs, query).slice(0, 10);
        const counts = Map.groupBy(top, (doc) => doc.provider);
        assert(
            [...counts.values()].every((rows) => rows.length <= 3),
            `${query}: ${top.map((doc) => doc.id)}`,
        );
    }
});

// Offline diagnostic only. Each wording runs alone against the public catalog.
// The original labels stay comparable with EVAL. Additional examples must
// deliver the same capability (e.g. captions, not a video search or summary).
// Run with deno test --cached-only --allow-read --allow-write=.output --allow-env mcp/discover.test.ts --filter "offline discover"
Deno.test("offline discover by wording", () => {
    const cases: [string, string, string, string[]][] = [
        [
            "text to speech",
            "Read this paragraph aloud and save the recording",
            "把这段文字读成语音",
            [
                "heygen#text-to-speech",
                "fishaudio#text-to-speech/timestamps",
            ],
        ],
        [
            "transcribe audio to text",
            "Write down what was said in this recording",
            "把会议录音转成文字",
            [],
        ],
        [
            "car recall lookup",
            "Has the manufacturer issued any recalls for this model and year?",
            "查询汽车召回记录",
            [
                "everyinfra#vehicle_data/recalls",
            ],
        ],
        [
            "decode VIN",
            "Identify a vehicle from its chassis number",
            "用车架号查车型",
            [
                "everyinfra#vehicle_data/vin_decode",
            ],
        ],
        [
            "find similar products from a photo",
            "Where can I buy the item in this picture?",
            "用图片找同款商品",
            [],
        ],
        [
            "upscale an image",
            "Increase the resolution of this picture",
            "提升图片分辨率",
            [
                "fal#fal-ai/clarity-upscaler",
                "topaz#image/upscale-generative",
            ],
        ],
        [
            "create an email inbox",
            "Give my agent a mailbox to receive messages",
            "给智能体创建邮箱",
            [],
        ],
        [
            "backlinks for a domain",
            "Which websites link to my site?",
            "查询网站外链",
            [
                "anyapi#ahrefs.backlinks",
                "dataforseo#backlinks/referring-domains",
                "everyinfra#backlinks/list",
                "everyinfra#backlinks/referring_domains",
            ],
        ],
        [
            "bitcoin price",
            "How much is one bitcoin worth right now?",
            "比特币现在多少钱",
            [
                "defillama#free/prices/current/{coins}",
                "defillama#coins/prices/current/{coins}",
            ],
        ],
        [
            "youtube video transcript",
            "Get the subtitles for this YouTube clip",
            "提取油管视频字幕",
            [
                "dataforseo#serp/youtube-subtitles",
                "anyapi#youtube.video_transcript",
                "anyapi#youtube.video_transcript_full",
                "crawl4ai#youtube/captions",
                "scrapecreators#v1/youtube/video/transcript",
                "supadata#v1/youtube/transcript",
            ],
        ],
    ];
    const original = new Map(EVAL);
    console.log("endpoints", docs.length);
    for (const i of [0, 1, 2] as const) {
        const group = ["phrase", "question", "zh"][i];
        const rows = cases.map((row) => {
            const labels = original.get(row[0]);
            assert(labels, row[0]);
            const accepted = [...labels, ...row[3]];
            for (const id of accepted) assert(bundle.endpoints[id], id);
            const query = row[i];
            const ranked = rankEndpoints(docs, query);
            const rank = (ids: string[]) =>
                ranked.findIndex((doc) => ids.includes(doc.id)) + 1 || null;
            return {
                group,
                query,
                candidates: ranked.length,
                original: rank(labels),
                expanded: rank(accepted),
                first: ranked[0]?.id ?? null,
            };
        });
        for (const row of rows) console.log(JSON.stringify(row));
        for (const labels of ["original", "expanded"] as const) {
            const hits = (k: number) =>
                rows.filter((r) => (r[labels] ?? Infinity) <= k).length;
            console.log(
                JSON.stringify({
                    group,
                    labels,
                    total: rows.length,
                    top3: hits(3),
                    top30: hits(30),
                    empty: rows.filter((r) => !r.candidates).length,
                }),
            );
        }
    }
});

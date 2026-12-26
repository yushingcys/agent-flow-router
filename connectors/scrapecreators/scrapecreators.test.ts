import { assert, assertEquals } from "@std/assert";
import { fromFileUrl } from "@std/path";
import type { Json } from "@shared/core";
import {
    estimateEndpoint,
    type Fixture,
    liveSkip,
    loadFixture,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";

const fixtures = fromFileUrl(new URL("./fixtures/", import.meta.url));
const fixture = (name: string) =>
    loadFixture(`${fixtures}synthetic-${name}.json`);

Deno.test("scrapecreators: all 210 endpoints share auth, consolidate, fromResponse, fromError, and one credit pool", async () => {
    const bundle = await testBundle();
    const ids = Object.keys(bundle.endpoints).filter((id) =>
        id.startsWith("scrapecreators#")
    );
    assertEquals(ids.length, 210);
    const first = bundle.endpoints[ids[0]];
    const auth = first.auth.inject.$fn.key;
    const consolidate = first.usage.consolidate?.$fn.key;
    const fromResponse = first.output.fromResponse?.$fn.key;
    const fromError = first.output.fromError?.$fn.key;
    assert(consolidate, "provider consolidate expected");
    assert(fromResponse, "provider fromResponse expected");
    assert(fromError, "provider fromError expected");
    for (const id of ids) {
        const doc = bundle.endpoints[id];
        assert(
            doc.request.url.startsWith("https://api.scrapecreators.com/"),
            id,
        );
        assertEquals(doc.auth.inject.$fn.key, auth, id);
        assertEquals(doc.usage.consolidate?.$fn.key, consolidate, id);
        assertEquals(doc.output.fromResponse?.$fn.key, fromResponse, id);
        assertEquals(doc.output.fromError?.$fn.key, fromError, id);
        assertEquals(Object.keys(doc.usage.credits), ["default"], id);
    }
});

Deno.test("scrapecreators: Reddit search strips credits_remaining and settles 1 credit", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("scrapecreators#v1/reddit/search"),
        input: { queryParams: { query: "ai agents" } },
        mode: "replay",
        fixture: await fixture("reddit-search"),
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.isProviderError, false);
    assertEquals(result.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });
    const out = result.output as Record<string, Json>;
    assertEquals(out.credits_remaining, undefined);
    assertEquals(out.credits_charged, undefined);
    assert(Array.isArray(out.posts));
});

Deno.test("scrapecreators: TikTok long AI transcript settles vendor credits_charged (30) over 1-credit card", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("scrapecreators#v1/tiktok/video/transcript"),
        input: {
            queryParams: {
                url: "https://www.tiktok.com/@creator/video/7499229683859426602",
                use_ai_as_fallback: "true",
                allow_long_transcription: true,
            },
        },
        mode: "replay",
        fixture: await fixture("tiktok-transcript"),
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage, {
        credits: { default: 30 },
        evidence: { CALL: 1 },
        mismatch: { derived: { default: 1 } },
    });
    const out = result.output as Record<string, Json>;
    assertEquals(out.credits_remaining, undefined);
    assertEquals(out.credits_charged, undefined);
    assert(typeof out.transcript === "string");
});

Deno.test("scrapecreators: TikTok audience demographics estimates and settles 26 credits", async () => {
    const unit = await testSealedUnit("scrapecreators#v1/tiktok/user/audience");
    const input = { queryParams: { handle: "charlidamelio" } };
    const est = await estimateEndpoint(unit, input);
    assertEquals(est, { credits: { default: 26 }, evidence: { CALL: 1 } });
    const result = await runEndpoint({
        unit,
        input,
        mode: "replay",
        fixture: await fixture("tiktok-audience"),
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage, {
        credits: { default: 26 },
        evidence: { CALL: 1 },
    });
});

Deno.test("scrapecreators: Instagram post comments bills 1 credit base and 15 with include_replies=true", async () => {
    const unit = await testSealedUnit(
        "scrapecreators#v2/instagram/post/comments",
    );
    const url = "https://www.instagram.com/reel/DOq6eV6iIgD";

    const baseInput = { queryParams: { url } };
    assertEquals(await estimateEndpoint(unit, baseInput), {
        credits: { default: 1 },
        evidence: { call: 1 },
    });
    const baseRes = await runEndpoint({
        unit,
        input: baseInput,
        mode: "replay",
        fixture: await fixture("instagram-comments"),
    });
    assertEquals(baseRes.usage, {
        credits: { default: 1 },
        evidence: { call: 1 },
    });

    const repliesInput = { queryParams: { url, include_replies: true } };
    assertEquals(await estimateEndpoint(unit, repliesInput), {
        credits: { default: 15 },
        evidence: { call: 1, include_replies: 1 },
    });
    const repliesRes = await runEndpoint({
        unit,
        input: repliesInput,
        mode: "replay",
        fixture: await fixture("instagram-comments-replies"),
    });
    assertEquals(repliesRes.usage, {
        credits: { default: 15 },
        evidence: { call: 1, include_replies: 1 },
    });
});

Deno.test("scrapecreators: YouTube transcript, Twitter profile, and Facebook post settle 1 credit", async () => {
    const cases: [string, string, Record<string, Json>][] = [
        [
            "scrapecreators#v1/youtube/video/transcript",
            "youtube-transcript",
            {
                queryParams: {
                    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                },
            },
        ],
        [
            "scrapecreators#v1/twitter/profile",
            "twitter-profile",
            { queryParams: { handle: "openai" } },
        ],
        [
            "scrapecreators#v1/facebook/post",
            "facebook-post",
            {
                queryParams: {
                    url: "https://www.facebook.com/meta/posts/123456",
                },
            },
        ],
    ];
    for (const [id, fx, input] of cases) {
        const result = await runEndpoint({
            unit: await testSealedUnit(id),
            input,
            mode: "replay",
            fixture: await fixture(fx),
        });
        assertEquals(result.httpStatus, 200, id);
        assertEquals(result.usage, {
            credits: { default: 1 },
            evidence: { CALL: 1 },
        }, id);
        const out = result.output as Record<string, Json>;
        assertEquals(out.credits_remaining, undefined, id);
    }
});

/** One representative call per platform: [path, fixture, query, output field]. */
const PLATFORMS: [string, string, Record<string, Json>, string][] = [
    ["v1/linkedin/profile", "linkedin-profile", {
        url: "https://www.linkedin.com/in/example/",
    }, "name"],
    [
        "v1/linkedin/ads/search",
        "linkedin-ads-search",
        { company: "Example" },
        "ads",
    ],
    ["v1/google/ad-library/advertisers/search", "google-ads-advertisers", {
        query: "example",
    }, "advertisers"],
    ["v1/google/search", "google-search", { query: "example" }, "results"],
    [
        "v1/threads/user/posts",
        "threads-user-posts",
        { handle: "example" },
        "posts",
    ],
    [
        "v1/bluesky/profile",
        "bluesky-profile",
        { handle: "example.bsky.social" },
        "did",
    ],
    [
        "v1/truthsocial/profile",
        "truthsocial-profile",
        { handle: "example" },
        "username",
    ],
    ["v1/pinterest/search", "pinterest-search", { query: "example" }, "pins"],
    [
        "v1/snapchat/profile",
        "snapchat-profile",
        { handle: "example" },
        "userProfile",
    ],
    ["v1/telegram/channel/posts", "telegram-channel-posts", {
        handle: "example",
    }, "posts"],
    ["v1/kwai/profile", "kwai-profile", { handle: "example" }, "data"],
    ["v1/flickr/search", "flickr-search", { query: "example" }, "posts"],
    ["v1/cosmos/search", "cosmos-search", { query: "example" }, "items"],
    [
        "v1/twitch/user/videos",
        "twitch-user-videos",
        { handle: "example" },
        "handle",
    ],
    ["v1/kick/video", "kick-video", {
        url: "https://kick.com/example/videos/1",
    }, "video"],
    ["v1/rumble/search", "rumble-search", { query: "example" }, "videos"],
    ["v1/spotify/track", "spotify-track", { id: "example" }, "name"],
    [
        "v1/apple-music/search",
        "apple-music-search",
        { query: "example" },
        "data",
    ],
    ["v1/soundcloud/track", "soundcloud-track", {
        url: "https://soundcloud.com/example/track",
    }, "duration"],
    ["v1/github/user/repositories", "github-user-repositories", {
        handle: "example",
    }, "repositories"],
    ["v1/amazon/shop", "amazon-shop", {
        url: "https://www.amazon.com/shop/example",
    }, "lists"],
    ["v1/linktree", "linktree", { url: "https://linktr.ee/example" }, "links"],
    ["v1/find-social-profiles", "find-social-profiles", {
        platform: "instagram",
        handle: "example",
    }, "profiles"],
];

Deno.test("scrapecreators: every platform settles its documented price and hides the meter", async () => {
    for (const [path, name, queryParams, field] of PLATFORMS) {
        const id = `scrapecreators#${path}`;
        const result = await runEndpoint({
            unit: await testSealedUnit(id),
            input: { queryParams },
            mode: "replay",
            fixture: await fixture(name),
        });
        assertEquals(result.httpStatus, 200, id);
        assertEquals(result.usage, {
            credits: { default: path === "v1/find-social-profiles" ? 10 : 1 },
            evidence: { CALL: 1 },
        }, id);
        const out = result.output as Record<string, Json>;
        assert(out[field] !== undefined, `${id}: ${field}`);
        assertEquals(out.credits_remaining, undefined, id);
        assertEquals(out.credits_charged, undefined, id);
    }
});

/** A run whose documented price depends on the input or the result. */
async function settle(
    path: string,
    queryParams: Record<string, string | boolean>,
    body: Record<string, Json>,
) {
    const unit = await testSealedUnit(`scrapecreators#${path}`);
    const chain: Fixture = {
        name: "synthetic-inline",
        description: "SYNTHETIC inline chain.",
        calls: [{
            req: {
                method: "GET",
                url: "{{request.url}}?" + Object.entries(queryParams)
                    .map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&"),
            },
            res: { status: 200, body: { success: true, ...body } },
        }],
    };
    const result = await runEndpoint({
        unit,
        input: { queryParams },
        mode: "replay",
        fixture: chain,
    });
    return {
        estimate: (await estimateEndpoint(unit, { queryParams })).credits,
        usage: result.usage,
    };
}

Deno.test("scrapecreators: creator emails hold 10 credits and settle 1 when none is found", async () => {
    const query = { platform: "instagram", handle: "example" };
    const found = await settle("v1/find-creator-emails", query, {
        credits_charged: 10,
        emails: [{ email: "booking@example.com", sources: [] }],
    });
    assertEquals(found.estimate, { default: 10 });
    assertEquals(found.usage, {
        credits: { default: 10 },
        evidence: { call: 1, emails_found: 1 },
    });
    const none = await settle("v1/find-creator-emails", query, {
        credits_charged: 1,
        emails: [],
    });
    assertEquals(none.estimate, { default: 10 });
    assertEquals(none.usage, {
        credits: { default: 1 },
        evidence: { call: 1 },
    });
});

Deno.test("scrapecreators: Google company ads cost 25 credits with ad details, 1 without", async () => {
    const list = await settle("v1/google/company/ads", {
        domain: "example.com",
    }, { credits_charged: 1, ads: [] });
    assertEquals(list.estimate, { default: 1 });
    assertEquals(list.usage.credits, { default: 1 });
    const details = await settle("v1/google/company/ads", {
        domain: "example.com",
        get_ad_details: "true",
    }, { credits_charged: 25, ads: [] });
    assertEquals(details.estimate, { default: 25 });
    assertEquals(details.usage, {
        credits: { default: 25 },
        evidence: { call: 1, ad_details: 1 },
    });
});

Deno.test("scrapecreators: Truth Social media downloads cost 10 credits only when media is found", async () => {
    const query = {
        url: "https://truthsocial.com/@example/1",
        download_media: true,
    };
    const found = await settle("v1/truthsocial/post", query, {
        credits_charged: 10,
        media_attachments: [{ id: "1" }],
    });
    assertEquals(found.estimate, { default: 10 });
    assertEquals(found.usage, {
        credits: { default: 10 },
        evidence: { call: 1, download_media: 1 },
    });
    const none = await settle("v1/truthsocial/post", query, {
        credits_charged: 1,
        media_attachments: [],
    });
    assertEquals(none.usage, {
        credits: { default: 1 },
        evidence: { call: 1 },
    });
});

Deno.test("scrapecreators: 401 and 402 errors digest message/code and bill nothing", async () => {
    const unit = await testSealedUnit("scrapecreators#v1/reddit/search");
    const input = { queryParams: { query: "ai agents" } };

    const r401 = await runEndpoint({
        unit,
        input,
        mode: "replay",
        fixture: await fixture("unauthorized"),
    });
    assertEquals(r401.httpStatus, 401);
    assertEquals(r401.isProviderError, true);
    assertEquals(r401.usage, { credits: {}, evidence: {} });
    assertEquals(
        (r401.output as { message: string; code?: string }).message,
        "Invalid API key",
    );
    assertEquals(
        (r401.output as { message: string; code?: string }).code,
        "unauthorized",
    );

    const r402 = await runEndpoint({
        unit,
        input,
        mode: "replay",
        fixture: await fixture("payment-required"),
    });
    assertEquals(r402.httpStatus, 402);
    assertEquals(r402.isProviderError, true);
    assertEquals(r402.usage, { credits: {}, evidence: {} });
    assertEquals(
        (r402.output as { message: string; code?: string }).code,
        "insufficient_credits",
    );
});

Deno.test({
    name: "scrapecreators#v1/reddit/search live",
    ignore: liveSkip("scrapecreators"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit("scrapecreators#v1/reddit/search"),
            input: { queryParams: { query: "deno" } },
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
        assertEquals(result.usage.credits, { default: 1 });
    },
});

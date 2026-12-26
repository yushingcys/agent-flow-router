import { assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import type { Json } from "@shared/core";
import { directTransport, Engine } from "@agent-flow/connector-engine";
import {
    liveSkip,
    loadFixture,
    runEndpoint,
    testSealedUnit,
} from "@shared/testing";

const HERE = fromFileUrl(new URL("./fixtures/", import.meta.url));
const fixture = (name: string) => loadFixture(`${HERE}${name}.json`);

/** Load an endpoint against one canned response and record what was sent. */
async function load(id: string, body: Json = {}) {
    const sent: Request[] = [];
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "test-key" }),
            fetch: (url, init) => {
                sent.push(new Request(url, init));
                return Promise.resolve(Response.json(body));
            },
        }),
    });
    return { sent, endpoint: await engine.load(await testSealedUnit(id)) };
}

Deno.test("podscan#episodes/search: replays a documented result as one request", async () => {
    const chain = await fixture("synthetic-episodes-search");
    const input = {
        queryParams: { query: '"solar energy"', has_guests: true, per_page: 2 },
    };
    const result = await runEndpoint({
        unit: await testSealedUnit("podscan#episodes/search"),
        input,
        mode: "replay",
        fixture: chain,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.output, chain.calls[0].res.body);
    assertEquals(result.usage.credits, { default: 1 });
    const { endpoint } = await load("podscan#episodes/search");
    assertEquals((await endpoint.estimate(input)).credits, { default: 1 });
});

Deno.test("podscan: sends the bearer key, path params and boolean strings", async () => {
    const { sent, endpoint } = await load(
        "podscan#podcasts/{podcast}/episodes",
    );
    await endpoint.run({
        pathParams: { podcast: "pd_abc" },
        queryParams: { exclude_transcript: true, per_page: 100, page: 2 },
    });
    assertEquals(
        sent[0].url,
        "https://podscan.fm/api/v1/podcasts/pd_abc/episodes" +
            "?exclude_transcript=true&per_page=100&page=2",
    );
    assertEquals(sent[0].headers.get("authorization"), "Bearer test-key");
});

Deno.test("podscan#podcasts/{podcast}/discover: indices and weights go out as repeated bracket keys", async () => {
    const { sent, endpoint } = await load(
        "podscan#podcasts/{podcast}/discover",
    );
    await endpoint.run({
        pathParams: { podcast: "pd_abc" },
        queryParams: {
            indices: ["content", "commercial"],
            weights: [0.7, 0.3],
            limit: 5,
        },
    });
    const query = new URL(sent[0].url).searchParams;
    assertEquals(query.getAll("indices[]"), ["content", "commercial"]);
    assertEquals(query.getAll("weights[]"), ["0.7", "0.3"]);
    assertEquals(query.get("limit"), "5");
    assertEquals(query.has("indices"), false);
});

Deno.test("podscan#episodes/search/by/feed-and-guid: a batch goes out as items[n][field]", async () => {
    const { sent, endpoint } = await load(
        "podscan#episodes/search/by/feed-and-guid",
    );
    await endpoint.run({
        queryParams: {
            items: [
                { rss_feed: "https://a.example/rss", guid: "g1" },
                { rss_feed: "https://b.example/rss", guid: "g2" },
            ],
            exclude_transcript: true,
        },
    });
    assertEquals(Object.fromEntries(new URL(sent[0].url).searchParams), {
        "exclude_transcript": "true",
        "items[0][rss_feed]": "https://a.example/rss",
        "items[0][guid]": "g1",
        "items[1][rss_feed]": "https://b.example/rss",
        "items[1][guid]": "g2",
    });
});

Deno.test("podscan#episodes/bulk: 250 ids are one request", async () => {
    const { sent, endpoint } = await load("podscan#episodes/bulk", {
        episodes: [],
        invalid_ids: [],
        not_found_ids: [],
    });
    const episode_ids = Array.from({ length: 250 }, (_, i) => `ep_${i}`);
    const result = await endpoint.run({
        body: { episode_ids },
        queryParams: { transcript_formatter: "plain_text" },
    });
    assertEquals(sent[0].method, "POST");
    assertEquals(await sent[0].json(), { episode_ids });
    assertEquals(
        new URL(sent[0].url).search,
        "?transcript_formatter=plain_text",
    );
    assertEquals(result.usage.credits, { default: 1 });
});

Deno.test("podscan#episodes/{episode}/transcript/download: a subtitle file comes back as text", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit(
            "podscan#episodes/{episode}/transcript/download",
        ),
        input: {
            pathParams: { episode: "ep_1" },
            queryParams: { format: "srt" },
        },
        mode: "replay",
        fixture: await fixture("synthetic-transcript-srt"),
    });
    assertEquals(
        result.output,
        "1\n00:00:00,000 --> 00:00:02,000\nWelcome back.\n",
    );
});

for (
    const [name, status, message] of [
        ["synthetic-not-found", 404, "Topic not found"],
        ["synthetic-rate-limited", 429, "Too many requests."],
    ] as const
) {
    Deno.test(`podscan errors (${name}): free, with the vendor's message`, async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit("podscan#topics/{topicId}"),
            input: { pathParams: { topicId: "tp_none" } },
            mode: "replay",
            fixture: await fixture(name),
        });
        assertEquals(result.httpStatus, status);
        assertEquals(result.isProviderError, true);
        assertEquals(result.usage, { credits: {}, evidence: {} });
        assertEquals((result.output as { message: string }).message, message);
    });
}

Deno.test("podscan: refuses values past the documented limits before sending", async () => {
    for (
        const [id, input] of [
            ["podscan#episodes/search", {
                queryParams: { query: "ai", per_page: 51 },
            }],
            ["podscan#episodes/search", { queryParams: {} }],
            ["podscan#podcasts/batch-probe", {
                body: { podcast_ids: Array(101).fill("pd_1") },
            }],
            ["podscan#sponsors/{sponsor}/podcasts", {
                pathParams: { sponsor: "en_1" },
                queryParams: { days: 14 },
            }],
            ["podscan#charts/{platform}/{countryCode}/{category}/top", {
                pathParams: {
                    platform: "youtube",
                    countryCode: "us",
                    category: "news",
                },
            }],
        ] as [string, Record<string, Json>][]
    ) {
        const { sent, endpoint } = await load(id);
        await assertRejects(() => endpoint.run(input));
        assertEquals(sent.length, 0);
    }
});

Deno.test({
    name: "podscan#stats live: returns platform totals",
    ignore: liveSkip("podscan"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit("podscan#stats"),
            input: {},
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
    },
});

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

async function load(id: string) {
    const sent: Request[] = [];
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "v2_test" }),
            fetch: (url, init) => {
                sent.push(new Request(url, init));
                return Promise.resolve(Response.json({ data: [] }));
            },
        }),
    });
    return { sent, endpoint: await engine.load(await testSealedUnit(id)) };
}

Deno.test("altindex#score/latest: replays the documented example as one request", async () => {
    const chain = await fixture("synthetic-score-latest");
    const result = await runEndpoint({
        unit: await testSealedUnit("altindex#score/latest"),
        input: { queryParams: { tickers: "AAPL" } },
        mode: "replay",
        fixture: chain,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.output, chain.calls[0].res.body);
    assertEquals(result.usage.credits, { default: 1 });
});

Deno.test("altindex#social/mentions: a ticker batch is one request with the X-API-Key header", async () => {
    const { sent, endpoint } = await load("altindex#social/mentions");
    const input = {
        queryParams: {
            platform: "reddit",
            tickers: "AAPL,MSFT,NVDA",
            from: "2026-12-01",
            to: "2026-12-24",
        },
    };
    assertEquals((await endpoint.estimate(input)).credits, { default: 1 });
    assertEquals((await endpoint.run(input)).usage.credits, { default: 1 });
    const url = new URL(sent[0].url);
    assertEquals(
        url.origin + url.pathname,
        "https://v2.api.altindex.com/api/social/mentions",
    );
    assertEquals(
        Object.fromEntries(url.searchParams),
        input.queryParams,
    );
    assertEquals(sent[0].headers.get("x-api-key"), "v2_test");
});

Deno.test("altindex errors: a plan limit is free and keeps the vendor's code", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("altindex#score/composite"),
        input: { queryParams: { ticker: "AAPL", from: "2019-01-01" } },
        mode: "replay",
        fixture: await fixture("synthetic-history-limit"),
    });
    assertEquals(result.httpStatus, 403);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    const output = result.output as Record<string, Json>;
    assertEquals(output.error_code, "HISTORY_LIMIT_EXCEEDED");
    assertEquals(
        output.message,
        "The requested range is older than your plan allows.",
    );
});

Deno.test("altindex: refuses undocumented values before sending", async () => {
    for (
        const [id, queryParams] of [
            ["altindex#social/sentiment", {
                platform: "wikipedia",
                ticker: "AAPL",
            }],
            ["altindex#ownership/insider", { limit: 501 }],
            ["altindex#ownership/congress", { side: "hold" }],
            ["altindex#employment/postings", {
                ticker: "AAPL",
                role_family: "retail,sales",
            }],
            ["altindex#score/composite", { ticker: "AAPL", from: "2026" }],
        ] as [string, Record<string, Json>][]
    ) {
        const { sent, endpoint } = await load(id);
        await assertRejects(() => endpoint.run({ queryParams }));
        assertEquals(sent.length, 0);
    }
});

Deno.test({
    name: "altindex#entities/search live: resolves a company name",
    ignore: liveSkip("altindex"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit("altindex#entities/search"),
            input: { queryParams: { query: "apple", limit: 1 } },
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
    },
});

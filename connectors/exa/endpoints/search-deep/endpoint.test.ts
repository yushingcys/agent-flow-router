import { assert, assertEquals } from "@std/assert";
import { fromFileUrl } from "@std/path";
import { directTransport, Engine } from "@agent-flow/connector-engine";
import {
    estimateEndpoint,
    liveSkip,
    loadFixture,
    runEndpoint,
    testSealedUnit,
} from "@shared/testing";

const ID = "exa#search/deep";
const fixturesDir = fromFileUrl(new URL("./fixtures/", import.meta.url));

Deno.test(`${ID} happy (synthetic): pins type 'deep', settles $0.012, strips costDollars`, async () => {
    const unit = await testSealedUnit(ID);
    assertEquals(
        await estimateEndpoint(unit, {
            body: { query: "solid-state battery commercial pilot lines" },
        }),
        { credits: { default: 0.012 }, evidence: { call: 1 } },
    );

    const fixture = await loadFixture(`${fixturesDir}synthetic-happy.json`);
    const sent: unknown[] = [];
    const loaded = await new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "test-key" }),
            fetch: (_url, init) => {
                sent.push(JSON.parse((init as RequestInit).body as string));
                const response = fixture.calls[0].res;
                return Promise.resolve(
                    new Response(JSON.stringify(response.body), {
                        status: response.status,
                        headers: { "content-type": "application/json" },
                    }),
                );
            },
        }),
    }).load(unit);

    const res = await loaded.run({
        body: {
            query: "solid-state battery commercial pilot lines",
            numResults: 2,
        },
    });
    assertEquals(sent, [
        {
            query: "solid-state battery commercial pilot lines",
            numResults: 2,
            moderation: false,
            type: "deep",
        },
    ]);
    assertEquals(res.usage, {
        credits: { default: 0.012 },
        evidence: { call: 1 },
    });
    assert(!("costDollars" in (res.output as Record<string, unknown>)));

    const replayed = await runEndpoint({
        unit,
        input: {
            body: { query: "solid-state battery commercial pilot lines" },
        },
        mode: "replay",
        fixture,
    });
    assertEquals(replayed.httpStatus, 200);
});

Deno.test({
    name: `${ID} live (gated on EXA_API_KEY)`,
    ignore: liveSkip("exa"),
    fn: async () => {
        const unit = await testSealedUnit(ID);
        const result = await runEndpoint({
            unit,
            input: {
                body: {
                    query: "compare Deno 2 workspaces and npm workspaces",
                    numResults: 2,
                },
            },
            mode: "live",
        });
        assertEquals(
            result.isProviderError,
            false,
            JSON.stringify(result.output),
        );
        assert(!("costDollars" in (result.output as Record<string, unknown>)));
    },
});

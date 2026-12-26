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
const TABLE = "nasdaq#datatables/{publisher}/{table}";
const pathParams = { publisher: "ETFG", table: "FUND" };

Deno.test(`${TABLE}: filters become columns and options become qopts`, async () => {
    const chain = await fixture("synthetic-table-rows");
    const result = await runEndpoint({
        unit: await testSealedUnit(TABLE),
        input: {
            pathParams,
            queryParams: {
                filters: { ticker: "SPY", "date.gte": "2014-01-01" },
                columns: "date,ticker,nav",
                per_page: 2,
            },
        },
        mode: "replay",
        fixture: chain,
    });
    assertEquals(result.output, chain.calls[0].res.body);
    assertEquals(result.usage.credits, { default: 1 });
});

Deno.test(`${TABLE}: refuses bulk export, a key in the filters, and no page size`, async () => {
    for (
        const queryParams of [
            { per_page: 10, filters: { "qopts.export": "true" } },
            { per_page: 10, filters: { api_key: "x" } },
            { per_page: 10_001 },
            {},
        ] as Record<string, Json>[]
    ) {
        await assertRejects(async () =>
            await runEndpoint({
                unit: await testSealedUnit(TABLE),
                input: { pathParams, queryParams },
                mode: "replay",
            })
        );
    }
});

Deno.test("nasdaq: the key travels in a header, never in the url", async () => {
    const sent: Request[] = [];
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "test-key" }),
            fetch: (url, init) => {
                sent.push(new Request(url, init));
                return Promise.resolve(Response.json({ dataset_data: {} }));
            },
        }),
    });
    const endpoint = await engine.load(
        await testSealedUnit(
            "nasdaq#datasets/{database_code}/{dataset_code}/data",
        ),
    );
    await endpoint.run({
        pathParams: { database_code: "WIKI", dataset_code: "FB" },
        queryParams: { limit: 1, collapse: "monthly" },
    });
    assertEquals(
        sent[0].url,
        "https://data.nasdaq.com/api/v3/datasets/WIKI/FB/data.json" +
            "?limit=1&collapse=monthly",
    );
    assertEquals(sent[0].headers.get("x-api-token"), "test-key");
});

Deno.test("nasdaq errors: a premium table is free and keeps the vendor's code", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit(`${TABLE}/metadata`),
        input: { pathParams },
        mode: "replay",
        fixture: await fixture("synthetic-premium"),
    });
    assertEquals(result.httpStatus, 403);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    assertEquals(
        (result.output as Record<string, Json>).error_code,
        "QEPx04",
    );
});

Deno.test({
    name: "nasdaq#databases/{database_code} live: describes a database",
    ignore: liveSkip("nasdaq"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit("nasdaq#databases/{database_code}"),
            input: { pathParams: { database_code: "WIKI" } },
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
    },
});

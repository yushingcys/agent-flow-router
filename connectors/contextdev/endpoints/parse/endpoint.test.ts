import { assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import { directTransport, Engine } from "@agent-flow/connector-engine";
import type { Json } from "@shared/core";
import {
    liveSkip,
    loadFixture,
    runEndpoint,
    testSealedUnit,
} from "@shared/testing";

const ID = "contextdev#parse";
const fixturesDir = fromFileUrl(new URL("./fixtures/", import.meta.url));
const INPUT = { body: { url: "https://example.com/report.pdf" } };

Deno.test(`${ID} happy (synthetic): 1 credit settled, stubs dropped, markdown lifted, key_metadata stripped`, async () => {
    const unit = await testSealedUnit(ID);
    const fixture = await loadFixture(`${fixturesDir}synthetic-happy.json`);
    const result = await runEndpoint({
        unit,
        input: INPUT,
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.isProviderError, false);
    assertEquals(result.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });
    assertEquals(result.output, {
        url: "https://example.com/report.pdf",
        markdown:
            "# Annual Report\n\n| Metric | Value |\n| --- | --- |\n| Revenue | $42M |",
        metadata: {
            sourceUrl: "https://example.com/report.pdf",
            finalUrl: "https://example.com/report.pdf",
            title: "Annual Report",
        },
        cache_metadata: { status: "miss", age_ms: 0 },
        request_id: "REQ_PARSE_1",
    });
});

Deno.test(`${ID} OCR surcharge (synthetic): vendor credits_consumed wins and fold rides as mismatch`, async () => {
    const unit = await testSealedUnit(ID);
    const fixture = await loadFixture(`${fixturesDir}synthetic-happy.json`);
    (fixture.calls[0].res.body as {
        key_metadata: { credits_consumed: number };
    }).key_metadata.credits_consumed = 4;

    const sentBodies: unknown[] = [];
    const loaded = await new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "test-key" }),
            fetch: (_url, init) => {
                sentBodies.push(
                    JSON.parse((init as RequestInit).body as string),
                );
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

    const result = await loaded.run({
        body: {
            url: "https://example.com/scanned.pdf",
            ocr: true,
            startPage: 1,
            endPage: 3,
            includeLinks: false,
        },
    });
    assertEquals(sentBodies, [
        {
            url: "https://example.com/scanned.pdf",
            formats: { markdown: true },
            markdownParams: { includeLinks: false },
            sharedParams: {
                parsers: {
                    pdf: { startPage: 1, endPage: 3, ocr: "auto" },
                },
            },
        },
    ]);
    assertEquals(result.usage, {
        credits: { default: 4 },
        evidence: { CALL: 1 },
        mismatch: { derived: { default: 1 } },
    });
});

Deno.test(`${ID} provider error (synthetic 415): zero usage, key_metadata redacted`, async () => {
    const unit = await testSealedUnit(ID);
    const fixture = await loadFixture(
        `${fixturesDir}synthetic-provider-error.json`,
    );
    const result = await runEndpoint({
        unit,
        input: INPUT,
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 415);
    assertEquals(result.isProviderError, true);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    assertEquals(result.output, {
        message: "Unsupported file type",
        error_code: "UNSUPPORTED_CONTENT",
        raw: {
            message: "Unsupported file type",
            error_code: "UNSUPPORTED_CONTENT",
            request_id: "REQ_PARSE_ERR",
        },
    });
});

Deno.test(`${ID}: schema validates URL and options`, async () => {
    const unit = await testSealedUnit(ID);
    const fixture = await loadFixture(`${fixturesDir}synthetic-happy.json`);
    const run = (body: Record<string, unknown>) =>
        runEndpoint({
            unit,
            input: { body: body as Record<string, Json> },
            mode: "replay",
            fixture,
        });
    for (
        const bad of [
            {},
            { url: "report.pdf" },
            { url: "https://example.com/report.pdf", startPage: 0 },
            { url: "https://example.com/report.pdf", country: "USA" },
            { url: "https://example.com/report.pdf", unknownField: true },
        ]
    ) {
        await assertRejects(() => run(bad), Error, "INVALID_INPUT");
    }
});

Deno.test({
    name: `${ID} live (gated on CONTEXTDEV_API_KEY)`,
    ignore: liveSkip("contextdev"),
    fn: async () => {
        const unit = await testSealedUnit(ID);
        const result = await runEndpoint({
            unit,
            input: { body: { url: "https://example.com" } },
            mode: "live",
        });
        assertEquals(
            result.isProviderError,
            false,
            JSON.stringify(result.output),
        );
        assertEquals(
            "key_metadata" in (result.output as Record<string, unknown>),
            false,
        );
    },
});

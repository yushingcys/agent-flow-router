import { assert, assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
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

Deno.test("anyapi: 615 generated SKUs share one auth, consolidate and error digest", async () => {
    const bundle = await testBundle();
    const docs = Object.values(bundle.endpoints).filter((d) =>
        d.provider === "anyapi"
    );
    assertEquals(docs.length, 615);
    const [first] = docs;
    for (const doc of docs) {
        const sku = doc.id.slice("anyapi#".length);
        assertEquals(doc.request.method, "POST", doc.id);
        assertEquals(
            doc.request.url,
            `https://api.getanyapi.com/v1/run/${sku}`,
        );
        assertEquals(doc.auth.inject.$fn.key, first.auth.inject.$fn.key);
        assertEquals(
            doc.usage.consolidate?.$fn.key,
            first.usage.consolidate?.$fn.key,
        );
        assertEquals(
            doc.output.fromError?.$fn.key,
            first.output.fromError?.$fn.key,
        );
        assertEquals(doc.usage.credits, { default: { label: "US dollars" } });
    }
});

Deno.test("anyapi#instagram.hashtag_recent_posts (synthetic): costUsd claimed and stripped", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("anyapi#instagram.hashtag_recent_posts"),
        input: { body: { hashtag: "skincare" } },
        mode: "replay",
        fixture: await fixture("flat-ok"),
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage, {
        credits: { default: 0.00188 },
        evidence: { PAGE: 1 },
    });
    const output = result.output as Record<string, unknown>;
    assertEquals(Object.keys(output).sort(), ["items", "output"]);
});

Deno.test("anyapi (synthetic): a failover to a dearer lane settles at costUsd", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("anyapi#instagram.hashtag_recent_posts"),
        input: { body: { hashtag: "skincare" } },
        mode: "replay",
        fixture: await fixture("failover-ok"),
    });
    assertEquals(result.usage.credits, { default: 0.0024 });
    assertEquals(result.usage.mismatch, { derived: { default: 0.00188 } });
});

Deno.test("anyapi#capterra.reviews (synthetic): base + per result, claim agrees with the fold", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("anyapi#capterra.reviews"),
        input: {
            body: { product: "https://www.capterra.com/p/135003/Slack/" },
        },
        mode: "replay",
        fixture: await fixture("linear-ok"),
    });
    assertEquals(result.usage.credits, { default: 0.00852 });
    assertEquals(result.usage.evidence, { call: 1, results: 3 });
    assertEquals(result.usage.mismatch, undefined);
});

Deno.test("anyapi (synthetic): a 401 digests `error`, bills nothing", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("anyapi#web.scrape"),
        input: { body: { url: "https://example.com" } },
        mode: "replay",
        fixture: await fixture("unauthorized"),
    });
    assertEquals(result.httpStatus, 401);
    assertEquals(result.isProviderError, true);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    assertEquals(result.output, {
        message: "missing credential",
        code: "unauthorized",
        raw: { error: "missing credential", code: "unauthorized" },
    });
});

Deno.test("anyapi (synthetic): a free miss on a paged SKU bills nothing and keeps found false", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("anyapi#instagram.hashtag_recent_posts"),
        input: { body: { hashtag: "no_such_tag_x" } },
        mode: "replay",
        fixture: await fixture("not-found"),
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(
        (result.output as { output: { found: boolean } }).output.found,
        false,
    );
    assertEquals(result.usage.credits, {});
});

Deno.test("anyapi: estimates scale with pages, submitted inputs and add-ons", async () => {
    const estimate = async (sku: string, input: Record<string, unknown>) =>
        (await estimateEndpoint(
            await testSealedUnit(`anyapi#${sku}`),
            input as Parameters<typeof estimateEndpoint>[1],
        )).evidence;
    assertEquals(
        await estimate("instagram.hashtag_recent_posts", {
            body: { hashtag: "skincare", pages: 3 },
        }),
        { PAGE: 3 },
    );
    assertEquals(
        await estimate("company_search.crustdata", {
            body: {
                filters: {
                    "field": "basic_info.primary_domain",
                    "type": "=",
                    "value": "posthog.com",
                },
                limit: 20,
                pages: 2,
            },
        }),
        { pages: 2, results: 40 },
    );
    assertEquals(
        await estimate("seo.search_intent", { body: { keywords: ["a", "b"] } }),
        { call: 1, keywords: 2 },
    );
    assertEquals(
        await estimate("people_search.ai_ark", { body: {} }),
        { RESULT: 10 },
    );
    assertEquals(
        await estimate("instagram.post", {
            body: {
                url: "https://www.instagram.com/p/DXsynthetic1/",
                hostVideo: true,
            },
        }),
        { call: 1, hosting: 1 },
    );
});

Deno.test("anyapi (synthetic): a durable SKU polls its Request and settles the result", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("anyapi#email_finding.icypeas"),
        input: { body: { firstname: "Jane", domainOrCompany: "example.com" } },
        mode: "replay",
        fixture: await fixture("durable-ok"),
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage, {
        credits: { default: 0.0168 },
        evidence: { CALL: 1 },
    });
    assertEquals(
        (result.output as { output: { data: { email: string } } }).output.data
            .email,
        "jane@example.com",
    );
});

Deno.test("anyapi (synthetic): a failed durable Request bills nothing", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("anyapi#email_verification.bounceban"),
        input: { body: { email: "jane@example.com" } },
        mode: "replay",
        fixture: await fixture("durable-failed"),
    });
    assertEquals(result.httpStatus, 500);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    assertEquals(
        (result.output as { code: string }).code,
        "provider_error",
    );
});

Deno.test("anyapi#youtube.channel_contact (synthetic): a charged lookup still running is handed over", async () => {
    const running = {
        requestId: "req_1",
        sku: "youtube.channel_contact",
        status: "running",
        createdAt: "2026-12-25T00:00:00Z",
        retryAfterSeconds: 5,
        costUsd: 0.11,
        collectUrl:
            "https://api.getanyapi.com/v1/requests/req_1/collect?token=synthetic",
        note: "Charged. The lookup is still running.",
    };
    const chain: Fixture = {
        name: "synthetic-durable-handover",
        description: "SYNTHETIC prepaid lookup that never finishes in time.",
        calls: [
            {
                req: { method: "POST", url: "{{request.url}}" },
                res: { status: 202, body: running },
            },
            ...Array.from({ length: 121 }, () => ({
                req: {
                    method: "GET" as const,
                    url: "https://api.getanyapi.com/v1/requests/req_1",
                },
                res: { status: 200, body: running },
            })),
        ],
    };
    const result = await runEndpoint({
        unit: await testSealedUnit("anyapi#youtube.channel_contact"),
        input: { body: { handle: "@example" } },
        mode: "replay",
        fixture: chain,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage, {
        credits: { default: 0.11 },
        evidence: { hits: 1, fresh: 0 },
    });
    const output = result.output as Record<string, unknown>;
    assertEquals(output.collectUrl, running.collectUrl);
    assertEquals("note" in output, false);
});

Deno.test("anyapi#youtube.video_download (synthetic): billed by file size under a stated cap", async () => {
    const unit = await testSealedUnit("anyapi#youtube.video_download");
    const body = {
        url: "https://www.youtube.com/watch?v=synthetic01",
        quality: "720p",
    };
    const result = await runEndpoint({
        unit,
        input: { body, queryParams: { max_cost_usd: "0.5" } },
        mode: "replay",
        fixture: await fixture("durable-file"),
    });
    assertEquals(result.usage.credits, { default: 0.00819 });
    assertEquals(result.usage.mismatch, undefined);
    const held = await estimateEndpoint(unit, {
        body,
        queryParams: { max_cost_usd: "0.5" },
    });
    assertEquals(Number(held.credits.default.toFixed(8)), 0.5);
    await assertRejects(
        () => estimateEndpoint(unit, { body }),
        Error,
        "INVALID_INPUT",
    );
});

Deno.test({
    name: "anyapi#google.search live",
    ignore: liveSkip("anyapi"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit("anyapi#google.search"),
            input: { body: { query: "agent flow router" } },
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
        assert((result.usage.credits.default ?? 0) > 0);
    },
});

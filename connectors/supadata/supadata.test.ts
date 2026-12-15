import { assert, assertEquals } from "@std/assert";
import { fromFileUrl } from "@std/path";
import type { Json } from "@shared/core";
import {
    liveSkip,
    loadFixture,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";

const fixtures = fromFileUrl(new URL("./fixtures/", import.meta.url));
const fixture = (name: string) =>
    loadFixture(`${fixtures}synthetic-${name}.json`);

Deno.test("supadata: all 13 endpoints share auth, consolidate, fromError, one pool, and interned batch lifecycles", async () => {
    const bundle = await testBundle();
    const ids = Object.keys(bundle.endpoints).filter((id) =>
        id.startsWith("supadata#")
    );
    assertEquals(ids.length, 13);
    const first = bundle.endpoints[ids[0]];
    const auth = first.auth.inject.$fn.key;
    const consolidate = first.usage.consolidate?.$fn.key;
    const fromError = first.output.fromError?.$fn.key;
    assert(consolidate, "provider consolidate expected");
    assert(fromError, "provider fromError expected");
    for (const id of ids) {
        const doc = bundle.endpoints[id];
        assert(doc.request.url.startsWith("https://api.supadata.ai/v1/"), id);
        assertEquals(doc.auth.inject.$fn.key, auth, id);
        assertEquals(doc.usage.consolidate?.$fn.key, consolidate, id);
        assertEquals(doc.output.fromError?.$fn.key, fromError, id);
        assertEquals(Object.keys(doc.usage.credits), ["default"], id);
    }
    const batchTranscript =
        bundle.endpoints["supadata#v1/youtube/transcript/batch"];
    const batchVideo = bundle.endpoints["supadata#v1/youtube/video/batch"];
    assertEquals(
        batchTranscript.lifecycle?.start?.$fn.key,
        batchVideo.lifecycle?.start?.$fn.key,
    );
    assertEquals(
        batchTranscript.lifecycle?.poll?.$fn.key,
        batchVideo.lifecycle?.poll?.$fn.key,
    );
});

Deno.test("supadata#v1/transcript sync 200 bills 1 credit via x-billable-requests", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("supadata#v1/transcript"),
        input: {
            queryParams: {
                url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                lang: "en",
            },
        },
        mode: "replay",
        fixture: await fixture("transcript-sync"),
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.isProviderError, false);
    assertEquals(result.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });
    const out = result.output as Record<string, Json>;
    assertEquals(out.lang, "en");
    assert(Array.isArray(out.content));
});

Deno.test("supadata#v1/transcript HTTP 206 (transcript-unavailable) bills 1 credit", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("supadata#v1/transcript"),
        input: {
            queryParams: {
                url: "https://www.tiktok.com/@user/video/123456",
                mode: "native",
            },
        },
        mode: "replay",
        fixture: await fixture("transcript-206"),
    });
    assertEquals(result.httpStatus, 206);
    assertEquals(result.isProviderError, false);
    assertEquals(result.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });
});

Deno.test("supadata#v1/transcript async 202 polls to completed and settles precharged x-billable-requests", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("supadata#v1/transcript"),
        input: {
            queryParams: {
                url: "https://www.tiktok.com/@user/video/123456",
                mode: "generate",
            },
        },
        mode: "replay",
        fixture: await fixture("transcript-async"),
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.isProviderError, false);
    assertEquals(result.usage, {
        credits: { default: 6 },
        evidence: { CALL: 1 },
        mismatch: { derived: { default: 1 } },
    });
    const out = result.output as Record<string, Json>;
    assertEquals(out.status, "completed");
});

Deno.test("supadata#v1/transcript async job failure synthesizes 500 and bills zero", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("supadata#v1/transcript"),
        input: {
            queryParams: {
                url: "https://www.tiktok.com/@user/video/999",
                mode: "generate",
            },
        },
        mode: "replay",
        fixture: await fixture("transcript-async-failed"),
    });
    assertEquals(result.httpStatus, 500);
    assertEquals(result.isProviderError, true);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    assertEquals(
        (result.output as { message: string; code?: string }).message,
        "Audio stream could not be decoded",
    );
    assertEquals(
        (result.output as { message: string; code?: string }).code,
        "internal-error",
    );
});

Deno.test("supadata: metadata, youtube search, extract async, and youtube batch settle via x-billable-requests", async () => {
    const meta = await runEndpoint({
        unit: await testSealedUnit("supadata#v1/metadata"),
        input: {
            queryParams: {
                url: "https://www.tiktok.com/@creator/video/123456",
            },
        },
        mode: "replay",
        fixture: await fixture("metadata"),
    });
    assertEquals(meta.httpStatus, 200);
    assertEquals(meta.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });

    const search = await runEndpoint({
        unit: await testSealedUnit("supadata#v1/youtube/search"),
        input: { queryParams: { query: "ai agents", type: "video" } },
        mode: "replay",
        fixture: await fixture("youtube-search"),
    });
    assertEquals(search.httpStatus, 200);
    assertEquals(search.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });

    const extract = await runEndpoint({
        unit: await testSealedUnit("supadata#v1/extract"),
        input: {
            body: {
                url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                prompt: "Extract main topics",
            },
        },
        mode: "replay",
        fixture: await fixture("extract-async"),
    });
    assertEquals(extract.httpStatus, 200);
    assertEquals(extract.usage, {
        credits: { default: 10 },
        evidence: { CALL: 1 },
        mismatch: { derived: { default: 5 } },
    });

    const batch = await runEndpoint({
        unit: await testSealedUnit("supadata#v1/youtube/transcript/batch"),
        input: { body: { videoIds: ["dQw4w9WgXcQ"] } },
        mode: "replay",
        fixture: await fixture("youtube-batch"),
    });
    assertEquals(batch.httpStatus, 200);
    assertEquals(batch.usage, {
        credits: { default: 2 },
        evidence: { CALL: 1 },
        mismatch: { derived: { default: 1 } },
    });
});

Deno.test("supadata: 401 and 402 errors digest details/code and bill nothing", async () => {
    const r401 = await runEndpoint({
        unit: await testSealedUnit("supadata#v1/metadata"),
        input: {
            queryParams: {
                url: "https://www.tiktok.com/@creator/video/123456",
            },
        },
        mode: "replay",
        fixture: await fixture("unauthorized"),
    });
    assertEquals(r401.httpStatus, 401);
    assertEquals(r401.isProviderError, true);
    assertEquals(r401.usage, { credits: {}, evidence: {} });
    assertEquals(
        (r401.output as { message: string; code?: string }).message,
        "Invalid or missing x-api-key header",
    );
    assertEquals(
        (r401.output as { message: string; code?: string }).code,
        "unauthorized",
    );

    const r402 = await runEndpoint({
        unit: await testSealedUnit("supadata#v1/youtube/transcript/translate"),
        input: { queryParams: { videoId: "dQw4w9WgXcQ", lang: "es" } },
        mode: "replay",
        fixture: await fixture("upgrade-required"),
    });
    assertEquals(r402.httpStatus, 402);
    assertEquals(r402.isProviderError, true);
    assertEquals(r402.usage, { credits: {}, evidence: {} });
    assertEquals(
        (r402.output as { message: string; code?: string }).code,
        "upgrade-required",
    );
});

Deno.test({
    name: "supadata#v1/youtube/video live",
    ignore: liveSkip("supadata"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit("supadata#v1/youtube/video"),
            input: { queryParams: { id: "dQw4w9WgXcQ" } },
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
        assertEquals(result.usage.credits, { default: 1 });
    },
});

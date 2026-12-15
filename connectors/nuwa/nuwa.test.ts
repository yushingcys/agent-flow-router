import { assert, assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import type { Json } from "@shared/core";
import {
    liveSkip,
    loadFixture,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";
import { directTransport, Engine } from "@agent-flow/connector-engine";

/**
 * Nuwa World connector test suite: covers both `nuwa#v1/face-search`
 * (multipart async lifecycle, 10 credits) and `nuwa#v1/deep-research`
 * (synchronous JSON POST, 20 credits).
 */

const HERE = fromFileUrl(new URL("./", import.meta.url));

/** Tiny 1x1 PNG base64 for replay & multipart wire verification. */
const TINY_PNG_B64 =
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=";

const FACE_INPUT = {
    body: {
        image: {
            base64: TINY_PNG_B64,
            contentType: "image/png",
            filename: "face.png",
        },
    },
};

const RESEARCH_INPUT = {
    body: {
        query: "What is Agent Flow?",
    },
};

async function estimateFor(id: string, body: Json) {
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "nw_sk_test" }),
            fetch: () => Promise.reject(new Error("estimate must not do IO")),
        }),
    });
    const loaded = await engine.load(await testSealedUnit(id));
    return loaded.estimate({ body });
}

Deno.test("nuwa: bundle contains exactly face-search and deep-research with expected lifecycle split", async () => {
    const bundle = await testBundle();
    const ids = Object.keys(bundle.endpoints)
        .filter((id) => id.startsWith("nuwa#"))
        .sort();
    assertEquals(ids, ["nuwa#v1/deep-research", "nuwa#v1/face-search"]);
    assert(bundle.endpoints["nuwa#v1/face-search"].lifecycle?.start);
    assert(bundle.endpoints["nuwa#v1/face-search"].lifecycle?.poll);
    assertEquals(
        bundle.endpoints["nuwa#v1/deep-research"].lifecycle,
        undefined,
    );
});

Deno.test("nuwa#v1/face-search: happy async chain settles 10 credits and returns matches", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-face-search-succeeded.json`,
    );
    const result = await runEndpoint({
        unit: await testSealedUnit("nuwa#v1/face-search"),
        input: FACE_INPUT,
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.isProviderError, false);
    assertEquals(result.usage, {
        credits: { default: 10 },
        evidence: { CALL: 1 },
    });
    const out = result.output as Record<string, unknown>;
    assertEquals(out.status, "completed");
    assertEquals(out.total_results, 1);
    assertEquals(out.max_score, 94.5);
    assertEquals(result.timing.attempts, 2);
});

Deno.test("nuwa#v1/face-search: sends multipart FormData with image file part", async () => {
    let seenForm: FormData | undefined;
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "nw_sk_test" }),
            fetch: (_input, init) => {
                if (init?.body instanceof FormData) {
                    seenForm = init.body;
                }
                return Promise.resolve(
                    new Response(
                        JSON.stringify({
                            error: { code: "NO_FACE", message: "stop" },
                        }),
                        {
                            status: 400,
                            headers: { "content-type": "application/json" },
                        },
                    ),
                );
            },
        }),
    });
    const loaded = await engine.load(
        await testSealedUnit("nuwa#v1/face-search"),
    );
    const res = await loaded.run(FACE_INPUT);
    assertEquals(res.httpStatus, 400);
    assert(seenForm instanceof FormData, "upload must be FormData");
    const part = seenForm.get("image");
    assert(part instanceof File, "image field must be a File part");
    assertEquals(part.name, "face.png");
});

Deno.test("nuwa#v1/face-search: 429 QUOTA_EXCEEDED maps to 402 with zero usage", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-face-search-quota.json`,
    );
    const result = await runEndpoint({
        unit: await testSealedUnit("nuwa#v1/face-search"),
        input: FACE_INPUT,
        mode: "replay",
        fixture,
    });
    assertEquals(result.isProviderError, true);
    assertEquals(result.httpStatus, 402);
    assertEquals(result.providerHttpStatus, 429);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    const out = result.output as Record<string, unknown>;
    assertEquals(out.code, "QUOTA_EXCEEDED");
    assertEquals(out.message, "Monthly credit quota exceeded");
});

Deno.test("nuwa#v1/face-search: terminal failed status synthesizes 500 with zero usage", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-face-search-failed.json`,
    );
    const result = await runEndpoint({
        unit: await testSealedUnit("nuwa#v1/face-search"),
        input: FACE_INPUT,
        mode: "replay",
        fixture,
    });
    assertEquals(result.isProviderError, true);
    assertEquals(result.httpStatus, 500);
    assertEquals(result.providerHttpStatus, 200);
    assertEquals(result.usage, { credits: {}, evidence: {} });
});

Deno.test("nuwa#v1/face-search: failing poll 503 throws retriable error", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-face-search-poll-503.json`,
    );
    const unit = await testSealedUnit("nuwa#v1/face-search");
    await assertRejects(
        () =>
            runEndpoint({
                unit,
                input: FACE_INPUT,
                mode: "replay",
                fixture,
            }),
        Error,
        "503",
    );
});

Deno.test("nuwa#v1/deep-research: happy sync call settles 20 credits", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-deep-research-succeeded.json`,
    );
    const result = await runEndpoint({
        unit: await testSealedUnit("nuwa#v1/deep-research"),
        input: RESEARCH_INPUT,
        mode: "replay",
        fixture,
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.isProviderError, false);
    assertEquals(result.usage, {
        credits: { default: 20 },
        evidence: { CALL: 1 },
    });
    const out = result.output as Record<string, unknown>;
    assert(typeof out.summary === "string" && out.summary.length > 0);
    assert(Array.isArray(out.facts) && out.facts.length > 0);
    assert(Array.isArray(out.sources) && out.sources.length > 0);
});

Deno.test("nuwa#v1/deep-research: 401 rejected settles zero usage with digested error", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-deep-research-rejected.json`,
    );
    const result = await runEndpoint({
        unit: await testSealedUnit("nuwa#v1/deep-research"),
        input: RESEARCH_INPUT,
        mode: "replay",
        fixture,
    });
    assertEquals(result.isProviderError, true);
    assertEquals(result.httpStatus, 401);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    const out = result.output as Record<string, unknown>;
    assertEquals(out.code, "INVALID_KEY");
    assertEquals(out.message, "Invalid or revoked API key");
});

Deno.test("nuwa: pure estimates hold flat per-call credits and reject invalid inputs", async () => {
    assertEquals(
        await estimateFor("nuwa#v1/face-search", FACE_INPUT.body),
        { credits: { default: 10 }, evidence: { CALL: 1 } },
    );
    assertEquals(
        await estimateFor("nuwa#v1/deep-research", RESEARCH_INPUT.body),
        { credits: { default: 20 }, evidence: { CALL: 1 } },
    );
    await assertRejects(
        () => estimateFor("nuwa#v1/deep-research", { query: "" }),
        Error,
        "INVALID_INPUT",
    );
    await assertRejects(
        () =>
            estimateFor("nuwa#v1/deep-research", {
                query: "ok",
                extra: true,
            }),
        Error,
        "INVALID_INPUT",
    );
});

Deno.test({
    name:
        "nuwa#v1/deep-research live: returns structured summary, facts, and sources",
    ignore: liveSkip("nuwa"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit("nuwa#v1/deep-research"),
            input: {
                body: {
                    query:
                        "What is the Model Context Protocol (MCP) by Anthropic?",
                },
            },
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
        const out = result.output as Record<string, unknown>;
        assert(typeof out.summary === "string" && out.summary.length > 0);
        assert(Array.isArray(out.sources));
        assertEquals(result.usage.credits.default, 20);
    },
});

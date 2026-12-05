import {
    assert,
    assertAlmostEquals,
    assertEquals,
    assertRejects,
} from "@std/assert";
import { fromFileUrl } from "@std/path";
import type { Json, RunInput } from "@shared/core";
import {
    liveSkip,
    loadFixture,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";
import { directTransport, Engine } from "@agent-flow/connector-engine";

/**
 * xAI Grok Imagine Video test suite (fixture strategy v2): eight minimal
 * shared chains in `fixtures/` exercise all five endpoints of the provider.
 *
 * All chains are SYNTHETIC until live recordings are captured with
 * `deno task record` using an active `XAI_API_KEY`.
 */

const HERE = fromFileUrl(new URL("./", import.meta.url));
const INPUTS = JSON.parse(
    await Deno.readTextFile(`${HERE}test-inputs.json`),
) as Record<string, RunInput["body"]>;

/** Literal USD derived fold for the 6-second fallback chain (no vendor ticks). */
const FALLBACK_USD: Record<
    string,
    { usd: number; evidence: Record<string, number> }
> = {
    "xai#v1/videos/grok-imagine-video-1.5": {
        usd: 0.84,
        evidence: { "720p": 6 },
    },
    "xai#v1/videos/grok-imagine-video-1.5-lite": {
        usd: 0.18,
        evidence: { "720p": 6 },
    },
    "xai#v1/videos/grok-imagine-video": {
        usd: 0.42,
        evidence: { "720p": 6 },
    },
    "xai#v1/videos/edits": {
        usd: 0.48,
        evidence: { output_second: 6, input_video_second: 6 },
    },
    "xai#v1/videos/extensions": {
        usd: 0.42,
        evidence: { output_second: 6 },
    },
};

const endpointIds = async (): Promise<string[]> => {
    const bundle = await testBundle();
    return Object.keys(bundle.endpoints)
        .filter((id) => id.startsWith("xai#"))
        .sort();
};

const inputFor = (id: string): RunInput => {
    const body = INPUTS[id.split("#")[1]];
    assert(body !== undefined, `${id}: no test input in test-inputs.json`);
    return { body };
};

const withOverrides = (id: string, extra: Record<string, Json>): RunInput => ({
    body: {
        ...(inputFor(id).body as Record<string, Json>),
        ...extra,
    },
});

Deno.test("xai: the literal rate table names exactly the five endpoints", async () => {
    assertEquals(Object.keys(FALLBACK_USD).sort(), await endpointIds());
});

Deno.test("xai: every endpoint completes the fallback chain, folded at its own published USD rate", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-task-succeeded-no-usage.json`,
    );
    for (const id of await endpointIds()) {
        const result = await runEndpoint({
            unit: await testSealedUnit(id),
            input: inputFor(id),
            mode: "replay",
            fixture,
        });
        assertEquals(result.httpStatus, 200, id);
        assertEquals(result.isProviderError, false, id);
        assertAlmostEquals(
            result.usage.credits.default,
            FALLBACK_USD[id].usd,
            1e-9,
            id,
        );
        assertEquals(result.usage.evidence, FALLBACK_USD[id].evidence, id);
        assertEquals(result.usage.mismatch, undefined, id);
        const output = result.output as Record<string, unknown>;
        assert(!("usage" in output), `${id}: usage stripped from output`);
        assertEquals(output.status, "done", id);
        const video = output.video as Record<string, unknown>;
        assert(typeof video.url === "string" && video.url.length > 0, id);
        assertEquals(video.duration, 6, id);
        assertEquals(result.timing.attempts, 2, id);
    }
});

Deno.test("xai: usage.cost_in_usd_ticks is the vendor's claim — it wins, strips usage, and cross-checks the fold", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-task-succeeded.json`,
    );
    // 1.5 at 720p × 6s = $0.84 = 8_400_000_000 ticks: claim and fold agree.
    const agree = await runEndpoint({
        unit: await testSealedUnit("xai#v1/videos/grok-imagine-video-1.5"),
        input: inputFor("xai#v1/videos/grok-imagine-video-1.5"),
        mode: "replay",
        fixture,
    });
    assertEquals(agree.httpStatus, 200);
    assertEquals(agree.usage, {
        credits: { default: 0.84 },
        evidence: { "720p": 6 },
    });
    assert(!("usage" in (agree.output as Record<string, unknown>)));

    // Base model at 720p × 6s folds $0.42, while the fixture claims $0.84:
    // vendor claim wins and derived fold rides out as mismatch.
    const disagree = await runEndpoint({
        unit: await testSealedUnit("xai#v1/videos/grok-imagine-video"),
        input: inputFor("xai#v1/videos/grok-imagine-video"),
        mode: "replay",
        fixture,
    });
    assertEquals(disagree.httpStatus, 200);
    assertEquals(disagree.usage.credits, { default: 0.84 });
    assertEquals(disagree.usage.evidence, { "720p": 6 });
    assertAlmostEquals(
        disagree.usage.mismatch?.derived.default ?? -1,
        0.42,
        1e-9,
    );
});

Deno.test("xai: resolution and input image lines follow the request", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-task-succeeded-no-usage.json`,
    );
    const cases: [
        string,
        Record<string, Json>,
        Record<string, number>,
        number,
    ][] = [
        [
            "xai#v1/videos/grok-imagine-video-1.5",
            { resolution: "480p" },
            { "480p": 6 },
            0.48,
        ],
        [
            "xai#v1/videos/grok-imagine-video-1.5",
            {
                resolution: "1080p",
                image: { url: "https://example.test/start.png" },
                last_frame: { url: "https://example.test/end.png" },
                keyframes: [
                    {
                        image: { url: "https://example.test/mid.png" },
                        timestamp_s: 3,
                    },
                ],
                reference_images: [
                    { url: "https://example.test/ref1.png" },
                    { url: "https://example.test/ref2.png" },
                ],
            },
            { "1080p": 6, input_image: 5 },
            1.55,
        ],
        [
            "xai#v1/videos/grok-imagine-video-1.5-lite",
            {
                resolution: "480p",
                image: { url: "https://example.test/start.png" },
            },
            { "480p": 6, input_image: 1 },
            0.13,
        ],
        [
            "xai#v1/videos/grok-imagine-video-1.5-lite",
            { resolution: "1080p" },
            { "1080p": 6 },
            0.84,
        ],
        [
            "xai#v1/videos/grok-imagine-video",
            {
                resolution: "480p",
                reference_images: [
                    { url: "https://example.test/ref1.png" },
                    { url: "https://example.test/ref2.png" },
                ],
            },
            { "480p": 6, input_image: 2 },
            0.304,
        ],
    ];
    for (const [id, extra, evidence, usd] of cases) {
        const result = await runEndpoint({
            unit: await testSealedUnit(id),
            input: withOverrides(id, extra),
            mode: "replay",
            fixture,
        });
        assertEquals(result.httpStatus, 200, id);
        assertAlmostEquals(result.usage.credits.default, usd, 1e-9, id);
        assertEquals(result.usage.evidence, evidence, id);
    }
});

Deno.test("xai: task failure → synthesized 500, zero usage, digested error", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-task-failed.json`,
    );
    const id = "xai#v1/videos/grok-imagine-video-1.5";
    const result = await runEndpoint({
        unit: await testSealedUnit(id),
        input: inputFor(id),
        mode: "replay",
        fixture,
    });
    assertEquals(result.isProviderError, true);
    assertEquals(result.httpStatus, 500);
    assertEquals(result.providerHttpStatus, 200);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    const output = result.output as Record<string, unknown>;
    assertEquals(output.message, "Video generation failed upstream");
    assertEquals(output.code, "generation_failed");
    assert("raw" in output);
});

Deno.test("xai: expired task → synthesized 500, zero usage", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-task-expired.json`,
    );
    const id = "xai#v1/videos/grok-imagine-video";
    const result = await runEndpoint({
        unit: await testSealedUnit(id),
        input: inputFor(id),
        mode: "replay",
        fixture,
    });
    assertEquals(result.isProviderError, true);
    assertEquals(result.httpStatus, 500);
    assertEquals(result.providerHttpStatus, 200);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    const output = result.output as Record<string, unknown>;
    assert((output.message as string).includes("expired"));
});

Deno.test("xai: moderation block without video.url → synthesized 422, zero usage", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-task-moderated.json`,
    );
    const id = "xai#v1/videos/grok-imagine-video-1.5";
    const result = await runEndpoint({
        unit: await testSealedUnit(id),
        input: inputFor(id),
        mode: "replay",
        fixture,
    });
    assertEquals(result.isProviderError, true);
    assertEquals(result.httpStatus, 422);
    assertEquals(result.providerHttpStatus, 200);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    const output = result.output as Record<string, unknown>;
    assert((output.message as string).includes("moderation"));
});

Deno.test("xai: done without video.url → synthesized 502, zero usage", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-task-no-video-url.json`,
    );
    const id = "xai#v1/videos/edits";
    const result = await runEndpoint({
        unit: await testSealedUnit(id),
        input: inputFor(id),
        mode: "replay",
        fixture,
    });
    assertEquals(result.isProviderError, true);
    assertEquals(result.httpStatus, 502);
    assertEquals(result.providerHttpStatus, 200);
    assertEquals(result.usage, { credits: {}, evidence: {} });
});

Deno.test("xai: rejected submit is DATA — vendor status, zero usage, digested error", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-submit-rejected.json`,
    );
    const id = "xai#v1/videos/grok-imagine-video";
    const result = await runEndpoint({
        unit: await testSealedUnit(id),
        input: inputFor(id),
        mode: "replay",
        fixture,
    });
    assertEquals(result.isProviderError, true);
    assertEquals(result.httpStatus, 400);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    const output = result.output as Record<string, unknown>;
    assertEquals(
        output.message,
        "Invalid resolution for model grok-imagine-video",
    );
    assertEquals(output.code, "Client specified an invalid argument");
});

Deno.test("xai: failing poll THROWS rather than abandoning a paid generation", async () => {
    const fixture = await loadFixture(
        `${HERE}fixtures/synthetic-poll-failed.json`,
    );
    const id = "xai#v1/videos/grok-imagine-video-1.5";
    const unit = await testSealedUnit(id);
    await assertRejects(
        () =>
            runEndpoint({ unit, input: inputFor(id), mode: "replay", fixture }),
        Error,
        "503",
    );
});

Deno.test("xai: toRequest pins the expected model id on every endpoint", async () => {
    const expectedModels: Record<string, string> = {
        "xai#v1/videos/grok-imagine-video-1.5": "grok-imagine-video-1.5",
        "xai#v1/videos/grok-imagine-video-1.5-lite":
            "grok-imagine-video-1.5-lite",
        "xai#v1/videos/grok-imagine-video": "grok-imagine-video",
        "xai#v1/videos/edits": "grok-imagine-video",
        "xai#v1/videos/extensions": "grok-imagine-video",
    };
    for (const [id, model] of Object.entries(expectedModels)) {
        let sentBody: Record<string, unknown> | undefined;
        const engine = new Engine({
            transport: directTransport({
                params: () => Promise.resolve({ apiKey: "test-key" }),
                fetch: async (input, init) => {
                    const url = input instanceof Request
                        ? input.url
                        : String(input);
                    const method = input instanceof Request
                        ? input.method
                        : init?.method ?? "GET";
                    if (method === "POST") {
                        const raw = input instanceof Request
                            ? await input.text()
                            : typeof init?.body === "string"
                            ? init.body
                            : "{}";
                        sentBody = JSON.parse(raw) as Record<string, unknown>;
                        // Return a rejected 400 immediately so the test inspects
                        // the exact POST body without waiting for a poll tick.
                        return new Response(
                            JSON.stringify({ error: "stop after submit" }),
                            {
                                status: 400,
                                headers: {
                                    "content-type": "application/json",
                                },
                            },
                        );
                    }
                    throw new Error("unexpected request " + url);
                },
            }),
        });
        const loaded = await engine.load(await testSealedUnit(id));
        const res = await loaded.run(inputFor(id));
        assertEquals(res.httpStatus, 400, id);
        assertEquals(sentBody?.model, model, id);
    }
});

/** Estimates are PURE — a transport that rejects proves no IO happens. */
async function estimateFor(id: string, body: Json) {
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "test-key" }),
            fetch: () => Promise.reject(new Error("estimate must not do IO")),
        }),
    });
    const loaded = await engine.load(await testSealedUnit(id));
    return loaded.estimate({ body });
}

Deno.test("xai: pure estimates materialize vendor defaults and hold accurate USD bounds", async () => {
    const checkEstimate = async (
        id: string,
        body: Json,
        usd: number,
        evidence: Record<string, number>,
    ) => {
        const est = await estimateFor(id, body);
        assertAlmostEquals(est.credits.default, usd, 1e-9, id);
        assertEquals(est.evidence, evidence, id);
    };
    // Default 8s at 720p on 1.5 = $1.12
    await checkEstimate(
        "xai#v1/videos/grok-imagine-video-1.5",
        { prompt: "a dog surfing" },
        1.12,
        { "720p": 8 },
    );
    // 1.5 Lite 10s at 480p + 2 images = $0.20 + $0.02 = $0.22
    await checkEstimate(
        "xai#v1/videos/grok-imagine-video-1.5-lite",
        {
            prompt: "a dog surfing",
            duration: 10,
            resolution: "480p",
            image: { url: "https://example.test/start.png" },
            reference_images: [{ url: "data:image/png;base64,iVBORw0KGgo=" }],
        },
        0.22,
        { "480p": 10, input_image: 2 },
    );
    // Base model default 8s at 720p = $0.56
    await checkEstimate(
        "xai#v1/videos/grok-imagine-video",
        { prompt: "a dog surfing" },
        0.56,
        { "720p": 8 },
    );
    // Edits hold 9s 720p ceiling + 9s input = $0.63 + $0.09 = $0.72
    await checkEstimate(
        "xai#v1/videos/edits",
        {
            prompt: "make the sky purple",
            video: { url: "https://example.test/clip.mp4" },
        },
        0.72,
        { output_second: 9, input_video_second: 9 },
    );
    // Extensions default 6s at 720p + 15s input ceiling = $0.42 + $0.15 = $0.57
    await checkEstimate(
        "xai#v1/videos/extensions",
        {
            prompt: "zoom out to space",
            video: { url: "https://example.test/clip.mp4" },
        },
        0.57,
        { output_second: 6, input_video_second: 15 },
    );
});

Deno.test("xai: input schema rejects invalid payloads before the wire", async () => {
    const rejects = async (id: string, body: Json, why: string) => {
        await assertRejects(
            () => estimateFor(id, body),
            Error,
            "INVALID_INPUT",
            why,
        );
    };
    const v15 = "xai#v1/videos/grok-imagine-video-1.5";
    const base = "xai#v1/videos/grok-imagine-video";
    await rejects(v15, { prompt: "x", model: "other" }, "unknown key model");
    await rejects(v15, { prompt: "x", duration: 0 }, "duration below 1");
    await rejects(v15, { prompt: "x", duration: 16 }, "duration above 15");
    await rejects(base, { prompt: "x", resolution: "1080p" }, "1080p on base");
    await rejects(
        v15,
        { prompt: "x", image: { url: "http://example.test/insecure.png" } },
        "plain http:// rejected",
    );
    await rejects(
        "xai#v1/videos/edits",
        {
            prompt: "x",
            video: { url: "https://example.test/a.mp4" },
            duration: 5,
        },
        "duration not supported on edits",
    );
    await rejects(
        "xai#v1/videos/extensions",
        {
            prompt: "x",
            video: { url: "https://example.test/a.mp4" },
            duration: 11,
        },
        "extension duration above 10",
    );
});

Deno.test("xai: fn provenance — one lifecycle, consolidate, and fromError shared across all five endpoints", async () => {
    const bundle = await testBundle();
    const ids = await endpointIds();
    const first = bundle.endpoints[ids[0]];
    const start = first.lifecycle?.start?.$fn.key;
    const poll = first.lifecycle?.poll?.$fn.key;
    const consolidate = first.usage.consolidate?.$fn.key;
    const fromError = first.output?.fromError?.$fn.key;
    assert(start && poll && consolidate && fromError);
    assertEquals(
        bundle.fnTable[start].provenance,
        "connectors/xai/provider.ts#lifecycle.start",
    );
    for (const id of ids) {
        const doc = bundle.endpoints[id];
        assertEquals(doc.lifecycle?.start?.$fn.key, start, id);
        assertEquals(doc.lifecycle?.poll?.$fn.key, poll, id);
        assertEquals(doc.usage.consolidate?.$fn.key, consolidate, id);
        assertEquals(doc.output?.fromError?.$fn.key, fromError, id);
        assertEquals(doc.lifecycle?.stop, undefined, `${id}: no stop`);
        assertEquals(doc.timeouts.pollMs, 5_000, id);
    }
    // 1.5-lite and base share identical estimate and evidence sources (interned)
    assertEquals(
        bundle.endpoints["xai#v1/videos/grok-imagine-video-1.5-lite"].usage
            .estimate.$fn.key,
        bundle.endpoints["xai#v1/videos/grok-imagine-video"].usage.estimate.$fn
            .key,
    );
    assertEquals(
        bundle.endpoints["xai#v1/videos/grok-imagine-video-1.5-lite"].usage
            .evidence.$fn.key,
        bundle.endpoints["xai#v1/videos/grok-imagine-video"].usage.evidence.$fn
            .key,
    );
});

Deno.test({
    name:
        "xai#v1/videos/grok-imagine-video-1.5-lite live: generates a 1s 480p clip and reports usage",
    ignore: liveSkip("xai"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit(
                "xai#v1/videos/grok-imagine-video-1.5-lite",
            ),
            input: {
                body: {
                    prompt: "A red rubber ball bouncing once on a wooden floor",
                    duration: 1,
                    resolution: "480p",
                    aspect_ratio: "16:9",
                },
            },
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
        const output = result.output as Record<string, unknown>;
        const video = output.video as Record<string, unknown>;
        assert(typeof video.url === "string" && video.url.length > 0);
        assert(!("usage" in output), "usage is stripped from payload");
        assert(result.usage.credits.default > 0);
    },
});

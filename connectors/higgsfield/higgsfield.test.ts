import {
    assert,
    assertAlmostEquals,
    assertEquals,
    assertRejects,
} from "@std/assert";
import { fromFileUrl } from "@std/path";
import type { Json, RunInput } from "@shared/core";
import {
    estimateEndpoint,
    type Fixture,
    liveSkip,
    loadFixture,
    replayFetch,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";
import { directTransport, Engine } from "@agent-flow/connector-engine";

/**
 * THE higgsfield suite. ALL chains are SYNTHETIC: no Higgsfield key was
 * available on 2026-12-25. Replace them with `deno task record` output once
 * one exists. Prices are typed by hand from the model pages.
 */

const HERE = fromFileUrl(new URL("./", import.meta.url));
const INPUTS = JSON.parse(
    await Deno.readTextFile(`${HERE}test-inputs.json`),
) as Record<string, Record<string, Json>>;
const CINEMA = "higgsfield/cinema-studio/4.0";
const PRESETS = "models/higgsfield/genjutsu/restyle/v1.0/presets";

/** Dollars held for each test input, and the quote its run settles on:
 *  5 s of 720p Cinema Studio, or a 5 s Genjutsu source (held at 30 s). */
const PRICES: Record<string, { hold: number; quote: string }> = {
    [CINEMA]: { hold: 2.3112, quote: "2.3112" },
    "higgsfield/genjutsu/motion-transfer/v1.0": {
        hold: 10.338,
        quote: "1.723",
    },
    "higgsfield/genjutsu/object-swap/v1.0": { hold: 25.038, quote: "4.173" },
    "higgsfield/genjutsu/restyle/v1.0": { hold: 9.54, quote: "1.59" },
};

const inputFor = (path: string): RunInput => ({ body: INPUTS[path] });

const fixtureFor = async (
    path: string,
    name: string,
    usd = PRICES[path]?.quote ?? "",
): Promise<Fixture> =>
    JSON.parse(
        JSON.stringify(
            await loadFixture(`${HERE}fixtures/synthetic-${name}.json`),
        )
            .replaceAll(
                "{{estimate.url}}",
                `https://api.higgsfield.ai/estimate/${path}`,
            )
            .replaceAll("{{usd}}", usd),
    );

const run = async (
    path: string,
    name: string,
    opts: { usd?: string; input?: RunInput } = {},
) => runEndpoint({
    unit: await testSealedUnit(`higgsfield#${path}`),
    input: opts.input ?? inputFor(path),
    mode: "replay",
    fixture: await fixtureFor(path, name, opts.usd),
});

const hold = async (path: string, body: Record<string, Json>) =>
    (await estimateEndpoint(await testSealedUnit(`higgsfield#${path}`), {
        body,
    })).credits.default;

Deno.test("higgsfield: its own video models and the style list", async () => {
    assertEquals(
        Object.keys((await testBundle()).endpoints)
            .filter((id) => id.startsWith("higgsfield#")).sort(),
        [...Object.keys(PRICES), PRESETS].map((p) => `higgsfield#${p}`).sort(),
    );
});

Deno.test("higgsfield: every model holds its list price and settles the quote", async () => {
    for (const [path, price] of Object.entries(PRICES)) {
        assertAlmostEquals(
            await hold(path, INPUTS[path]),
            price.hold,
            1e-9,
            path,
        );
        const result = await run(path, "succeeded");
        assertEquals(result.httpStatus, 200, path);
        assertEquals(
            result.usage.credits,
            { default: Number(price.quote) },
            path,
        );
        // the quote matches the list-price fold, so no mismatch is reported
        assertEquals(result.usage.mismatch, undefined, path);
        const output = result.output as Record<string, Json>;
        const video = output.video as Record<string, string>;
        assert(video.url.startsWith("https://"), path);
    }
});

Deno.test("higgsfield: a discounted quote wins and the list price rides along", async () => {
    const result = await run(CINEMA, "succeeded", { usd: "1.61784" });
    assertEquals(result.usage.credits, { default: 1.61784 });
    assertAlmostEquals(
        result.usage.mismatch?.derived?.default ?? 0,
        2.3112,
        1e-9,
    );
});

Deno.test("higgsfield: Cinema Studio bills video references at the lower rate", async () => {
    // 5 s out + 30 s of references at most, at 720p: 756000 tokens
    assertAlmostEquals(
        await hold(CINEMA, {
            prompt: "match <<<video_1>>>",
            video_urls: ["https://example.test/ref.mp4"],
        }),
        9.70704,
        1e-9,
    );
    // an empty list is no reference
    assertAlmostEquals(
        await hold(CINEMA, { prompt: "a street", video_urls: [] }),
        2.3112,
        1e-9,
    );
    // 480p matches the published $0.2056 per second
    assertAlmostEquals(
        await hold(CINEMA, {
            prompt: "a street",
            duration: 10,
            resolution: "480p",
        }),
        2.056,
        1e-4,
    );
    // 10 s of references + 5 s out, as quoted
    const result = await run(CINEMA, "succeeded", {
        usd: "4.16016",
        input: {
            body: {
                prompt: "match <<<video_1>>>",
                video_urls: ["https://example.test/ref.mp4"],
            },
        },
    });
    assertEquals(result.usage.evidence, { tokens_video_input: 324000 });
});

Deno.test("higgsfield: no price, no submit", async () => {
    const rejected = await run(
        "higgsfield/genjutsu/motion-transfer/v1.0",
        "estimate-rejected",
    );
    assertEquals(rejected.httpStatus, 422);
    assertEquals(rejected.usage, { credits: {}, evidence: {} });
    await assertRejects(
        () => run(CINEMA, "estimate-unavailable"),
        Error,
        "503",
    );
});

Deno.test("higgsfield: refused, failed and moderated requests cost nothing", async () => {
    for (
        const [name, status] of [
            ["submit-rejected", 403],
            ["failed", 500],
            ["nsfw", 422],
        ] as const
    ) {
        const result = await run(CINEMA, name);
        assertEquals(result.httpStatus, status, name);
        assertEquals(result.usage, { credits: {}, evidence: {} }, name);
    }
});

Deno.test("higgsfield: a failing status read throws rather than abandoning a paid request", async () => {
    await assertRejects(() => run(CINEMA, "status-unavailable"), Error, "502");
});

Deno.test("higgsfield: the submit repeats the quoted body under an idempotency key", async () => {
    const unit = await testSealedUnit(`higgsfield#${CINEMA}`);
    const url = unit.doc.request.url;
    const replay = replayFetch(await fixtureFor(CINEMA, "succeeded"), {
        "request.url": url,
        "request.origin": new URL(url).origin,
    });
    const sent: RequestInit[] = [];
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ keyId: "id", keySecret: "secret" }),
            fetch: (input, init) => {
                sent.push((init ?? {}) as RequestInit);
                return replay(input, init);
            },
        }),
        sleep: () => Promise.resolve(),
    });
    await (await engine.load(unit)).run(inputFor(CINEMA));
    const headers = sent.map((s) => s.headers as Record<string, string>);
    for (const h of headers) assertEquals(h.Authorization, "Key id:secret");
    assertEquals(sent[0].body, sent[1].body);
    assertEquals(headers[0]["Idempotency-Key"], undefined);
    assert(headers[1]["Idempotency-Key"].length >= 32);
});

Deno.test("higgsfield: the style list is free and synchronous", async () => {
    const result = await run(PRESETS, "restyle-presets", { input: {} });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage.credits, {});
    const items = (result.output as Record<string, Json>).items as Json[];
    assertEquals(items.length, 1);
});

Deno.test({
    name: "higgsfield: live free style list",
    ignore: liveSkip("higgsfield", ["keyId", "keySecret"]),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit(`higgsfield#${PRESETS}`),
            input: {},
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
    },
});

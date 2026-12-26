import { assert, assertEquals, assertRejects } from "@std/assert";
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
 * THE fal suite. One chain per result shape serves every model. ALL chains are
 * SYNTHETIC: no fal key was available on 2026-12-25. Replace them with
 * `deno task record` output once one exists.
 *
 * Holds and bills are typed by hand from each model's price on fal.ai, never
 * re-derived from the code under test.
 */

const HERE = fromFileUrl(new URL("./", import.meta.url));
const INPUTS = JSON.parse(
    await Deno.readTextFile(`${HERE}test-inputs.json`),
) as Record<string, Record<string, Json>>;

/** The chains return two 1248x832 images (2 MP each, rounded up), or one
 *  2048x2048 image (5 MP), or a video, after 3.42 s of inference (4 s,
 *  rounded up). */
const PRICES: Record<
    string,
    { app: string; hold: Record<string, number>; bill: Record<string, number> }
> = {
    "fal-ai/flux-pro/v1.1-ultra": {
        app: "flux-pro",
        hold: { default: 0.12 },
        bill: { default: 0.12 },
    },
    "fal-ai/flux-pro/kontext": {
        app: "flux-pro",
        hold: { default: 0.04 },
        bill: { default: 0.08 },
    },
    "fal-ai/flux-pro/kontext/max": {
        app: "flux-pro",
        hold: { default: 0.08 },
        bill: { default: 0.16 },
    },
    "fal-ai/flux-pro/kontext/multi": {
        app: "flux-pro",
        hold: { default: 0.04 },
        bill: { default: 0.08 },
    },
    "fal-ai/flux-pro/kontext/max/multi": {
        app: "flux-pro",
        hold: { default: 0.08 },
        bill: { default: 0.16 },
    },
    "fal-ai/flux-pro/kontext/text-to-image": {
        app: "flux-pro",
        hold: { default: 0.04 },
        bill: { default: 0.08 },
    },
    "fal-ai/flux-pro/kontext/max/text-to-image": {
        app: "flux-pro",
        hold: { default: 0.08 },
        bill: { default: 0.16 },
    },
    "fal-ai/flux-kontext/dev": {
        app: "flux-kontext",
        hold: { default: 0.025 },
        bill: { default: 0.1 },
    },
    "fal-ai/birefnet/v2": {
        app: "birefnet",
        hold: {},
        bill: { a100_second: 4 },
    },
    "fal-ai/clarity-upscaler": {
        app: "clarity-upscaler",
        hold: { default: 0.12 },
        bill: { default: 0.15 },
    },
    "fal-ai/aura-sr": {
        app: "aura-sr",
        hold: {},
        bill: { a100_second: 4 },
    },
    "fal-ai/mmaudio-v2": {
        app: "mmaudio-v2",
        hold: { default: 0.005 },
        bill: { default: 0.005 },
    },
};

/** The happy chain for the shape a model answers with. */
const chainFor = (path: string) =>
    path.includes("/flux-")
        ? "images-succeeded"
        : path.includes("/mmaudio")
        ? "video-succeeded"
        : "image-succeeded";

const inputFor = (path: string): RunInput => ({ body: INPUTS[path] });

/** Binds the request routes, which carry the owner and the app only. */
const fixtureFor = async (path: string, name: string): Promise<Fixture> =>
    JSON.parse(
        JSON.stringify(
            await loadFixture(`${HERE}fixtures/synthetic-${name}.json`),
        ).replaceAll(
            "{{app.url}}",
            `https://queue.fal.run/fal-ai/${PRICES[path].app}`,
        ),
    );

const run = async (path: string, name: string) =>
    runEndpoint({
        unit: await testSealedUnit(`fal#${path}`),
        input: inputFor(path),
        mode: "replay",
        fixture: await fixtureFor(path, name),
    });

/** Float dust from rate x count is not a price difference. */
const cents = (credits: Record<string, number>) =>
    Object.fromEntries(
        Object.entries(credits).map(([k, v]) => [k, Number(v.toFixed(9))]),
    );

Deno.test("fal: the curated models, by their own model ids", async () => {
    assertEquals(
        Object.keys((await testBundle()).endpoints)
            .filter((id) => id.startsWith("fal#")).sort(),
        Object.keys(PRICES).map((p) => `fal#${p}`).sort(),
    );
});

Deno.test("fal: every model holds its price and bills what came back", async () => {
    for (const [path, { hold, bill }] of Object.entries(PRICES)) {
        const estimate = await estimateEndpoint(
            await testSealedUnit(`fal#${path}`),
            inputFor(path),
        );
        assertEquals(cents(estimate.credits), hold, path);
        const result = await run(path, chainFor(path));
        assertEquals(result.httpStatus, 200, path);
        assertEquals(cents(result.usage.credits), bill, path);
        assertEquals(result.timing.attempts, 3, path);
        const output = result.output as Record<string, Json>;
        assertEquals(output.metrics, { inference_time: 3.42 }, path);
        assert(typeof output.request_id === "string", path);
    }
});

Deno.test("fal: a model error behind COMPLETED is DATA with zero usage", async () => {
    const result = await run("fal-ai/clarity-upscaler", "model-error");
    assertEquals(result.httpStatus, 422);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    const detail = (result.output as Record<string, Json>).detail as Json[];
    assertEquals(
        (detail[0] as Record<string, Json>).type,
        "file_download_error",
    );
});

Deno.test("fal: a refused submit is DATA with zero usage", async () => {
    const result = await run("fal-ai/flux-pro/kontext", "submit-rejected");
    assertEquals(result.httpStatus, 401);
    assertEquals(result.usage, { credits: {}, evidence: {} });
});

Deno.test("fal: a failed read throws rather than dropping a paid result", async () => {
    await assertRejects(
        () => run("fal-ai/flux-pro/kontext", "status-unavailable"),
        Error,
        "503",
    );
    await assertRejects(
        () => run("fal-ai/flux-pro/kontext", "result-unavailable"),
        Error,
        "502",
    );
});

Deno.test("fal: every call carries fal's Key scheme", async () => {
    const path = "fal-ai/flux-pro/kontext/max/multi";
    const unit = await testSealedUnit(`fal#${path}`);
    const replay = replayFetch(await fixtureFor(path, chainFor(path)), {
        "request.url": unit.doc.request.url,
    });
    const auth: string[] = [];
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "id:secret" }),
            fetch: (input, init) => {
                auth.push(
                    ((init as RequestInit).headers as Record<string, string>)
                        .Authorization,
                );
                return replay(input, init);
            },
        }),
        sleep: () => Promise.resolve(),
    });
    await (await engine.load(unit)).run(inputFor(path));
    assertEquals(auth, Array(5).fill("Key id:secret"));
});

Deno.test({
    name: "fal: live one-image Kontext text-to-image",
    ignore: liveSkip("fal"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit(
                "fal#fal-ai/flux-pro/kontext/text-to-image",
            ),
            input: { body: { prompt: "a red apple on a white table" } },
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
        assertEquals(cents(result.usage.credits), { default: 0.04 });
    },
});

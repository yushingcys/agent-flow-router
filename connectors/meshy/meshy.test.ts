import { assert, assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import type { Json, RunInput } from "@shared/core";
import {
    estimateEndpoint,
    liveSkip,
    loadFixture,
    replayFetch,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";
import { directTransport, Engine } from "@agent-flow/connector-engine";

/**
 * THE meshy suite. Two shared chains serve every endpoint: one for v2 tasks,
 * one for Creative Lab. ALL chains are SYNTHETIC: no Meshy key was available
 * on 2026-12-25. Replace them with `deno task record` output once one exists.
 *
 * CREDITS is typed by hand from docs.meshy.ai/api/pricing, never re-derived
 * from the code under test.
 */

const HERE = fromFileUrl(new URL("./", import.meta.url));
const INPUTS = JSON.parse(
    await Deno.readTextFile(`${HERE}test-inputs.json`),
) as Record<string, Record<string, Json>>;
const TASK_ID = "018a210d-8ba4-705c-b111-1f1776f7f578";

/** Credits for each test input. */
const CREDITS: Record<string, number> = {
    "v2/text-to-3d": 30,
    "v2/image-to-3d": 30,
    "v2/multi-image-to-3d": 30,
    "v2/retexture": 10,
    "v2/remesh": 5,
    "v2/convert": 1,
    "v2/resize": 1,
    "v2/uv-unwrap": 5,
    "v2/model-edit": 20,
    "v2/rigging": 5,
    "v2/rigging/check": 1,
    // two actions
    "v2/animations": 6,
    "v2/text-to-motion": 10,
    // held at the 60 second maximum
    "v2/video-to-motion": 300,
    "v2/text-to-image": 9,
    "v2/image-to-image": 12,
    "v2/print/multi-color": 10,
    "v2/print/analyze": 0,
    "v2/print/repair": 10,
    "v2/print/split": 10,
    "v2/relief": 20,
    "creative-lab/keychain/v1/prototype": 6,
    "creative-lab/keychain/v1/build": 30,
    "creative-lab/fridge-magnet/v1/prototype": 6,
    "creative-lab/fridge-magnet/v1/build": 30,
    "creative-lab/figure/v1/prototype": 6,
    "creative-lab/figure/v1/build": 30,
    "creative-lab/vinyl-figure/v1/prototype": 6,
    "creative-lab/vinyl-figure/v1/build": 30,
    "creative-lab/brick-figure/v1/prototype": 6,
    "creative-lab/brick-figure/v1/build": 30,
    "creative-lab/fidget-pixel/v1/prototype": 6,
    "creative-lab/fidget-pixel/v1/build": 30,
    "creative-lab/keycap/v1/prototype": 12,
    "creative-lab/keycap/v1/build": 50,
    "creative-lab/lamp/v1/prototype": 30,
    "creative-lab/lamp/v1/build": 6,
    "creative-lab/fidget-collapsible/v1": 6,
};
const LIBRARY = "v2/animations/library";

const inputFor = (path: string): RunInput => {
    const body = INPUTS[path];
    assert(body !== undefined, `${path}: no test input`);
    return { body };
};

const run = async (path: string, fixture: string, input = inputFor(path)) =>
    runEndpoint({
        unit: await testSealedUnit(`meshy#${path}`),
        input,
        mode: "replay",
        fixture: await loadFixture(
            `${HERE}fixtures/synthetic-${fixture}.json`,
        ),
    });

const hold = async (path: string, body: Record<string, Json>) =>
    (await estimateEndpoint(await testSealedUnit(`meshy#${path}`), { body }))
        .credits.default ?? 0;

Deno.test("meshy: the endpoint ids are the documented routes", async () => {
    assertEquals(
        Object.keys((await testBundle()).endpoints)
            .filter((id) => id.startsWith("meshy#")).sort(),
        [...Object.keys(CREDITS), LIBRARY].map((p) => `meshy#${p}`).sort(),
    );
});

Deno.test("meshy: every task endpoint holds and settles its published price", async () => {
    for (const [path, credits] of Object.entries(CREDITS)) {
        assertEquals(await hold(path, INPUTS[path]), credits, path);
        if (path === "v2/video-to-motion") continue;
        const result = await run(
            path,
            path.startsWith("creative-lab/")
                ? "creative-lab-succeeded"
                : "task-succeeded",
        );
        assertEquals(result.httpStatus, 200, path);
        assertEquals(result.usage.credits.default ?? 0, credits, path);
        const output = result.output as Record<string, Json>;
        assertEquals(output.id, TASK_ID, path);
        assert(!("consumed_credits" in output), path);
        assertEquals(result.timing.attempts, 2, path);
    }
});

Deno.test("meshy: the 3D rate card reproduces Meshy's price table", async () => {
    const base = { prompt: "a chair", texture_model: "meshy-7" };
    // ai_model -> [mesh only, 2K, 4K, 8K]
    const table: Record<string, number[]> = {
        "latest": [20, 30, 30, 35],
        "meshy-standard-latest": [20, 30, 30, 35],
        "meshy-7.5": [20, 30, 30, 35],
        "meshy-7.1": [20, 30, 30, 35],
        "meshy-6-lite": [5, 15, 15, 20],
        "meshy-t2": [5, 15, 15, 20],
        "meshy-t2.5": [5, 15, 15, 20],
        "meshy-t3-preview": [10, 20, 20, 25],
        "meshy-smart-topology-latest": [10, 20, 20, 25],
    };
    for (const [ai_model, row] of Object.entries(table)) {
        assertEquals(
            [
                await hold("v2/text-to-3d", {
                    prompt: "a chair",
                    ai_model,
                    should_texture: false,
                }),
                await hold("v2/text-to-3d", { ...base, ai_model }),
                await hold("v2/text-to-3d", {
                    ...base,
                    ai_model,
                    texture_resolution: "4k",
                }),
                await hold("v2/text-to-3d", {
                    ...base,
                    ai_model,
                    texture_resolution: "8k",
                }),
            ],
            row,
            ai_model,
        );
    }
    // surcharges: Ultra geometry 5, low-poly twin 10
    assertEquals(
        await hold("v2/image-to-3d", {
            image_url: "https://example.test/a.jpg",
            should_texture: false,
            geometry_resolution: "4k",
            add_low_poly: true,
        }),
        35,
    );
    assertEquals(
        await hold("v2/retexture", {
            ...INPUTS["v2/retexture"],
            texture_resolution: "8k",
        }),
        15,
    );
    assertEquals(
        await hold("v2/text-to-motion", {
            prompt: "a bow",
            duration: 2.5,
            mode: "swift",
        }),
        3,
    );
});

Deno.test("meshy: image prices follow the model", async () => {
    const prices: Record<string, [number, number]> = {
        "nano-banana": [3, 3],
        "nano-banana-2": [6, 6],
        "nano-banana-2-lite": [3, 3],
        "nano-banana-2-1": [4, 4],
        "nano-banana-3": [4, 4],
        "nano-banana-pro": [9, 9],
        "gpt-image-2-6-flare": [9, 12],
    };
    for (const [ai_model, [text, image]] of Object.entries(prices)) {
        const body = { ai_model, prompt: "a robot" };
        assertEquals(await hold("v2/text-to-image", body), text, ai_model);
        assertEquals(
            await hold("v2/image-to-image", {
                ...body,
                input_task_id: TASK_ID,
            }),
            image,
            ai_model,
        );
    }
});

Deno.test("meshy: the credits Meshy reports win over the rate card", async () => {
    const result = await run("v2/image-to-3d", "task-succeeded-billed", {
        body: { ...INPUTS["v2/image-to-3d"], add_low_poly: true },
    });
    assertEquals(result.usage.credits, { default: 30 });
    assertEquals(result.usage.mismatch?.derived, { default: 40 });
});

Deno.test("meshy: video to motion bills the clip's length to the whole credit", async () => {
    const result = await run("v2/video-to-motion", "motion-succeeded");
    assertEquals(result.usage, {
        credits: { default: 13 },
        evidence: { CREDIT: 13 },
    });
});

Deno.test("meshy: the animation library answers synchronously, free", async () => {
    const result = await run(LIBRARY, "animations-library", {});
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage.credits, {});
    assertEquals((result.output as Json[]).length, 1);
});

Deno.test("meshy: a refused create and a failed task cost nothing", async () => {
    const refused = await run("v2/remesh", "create-rejected");
    assertEquals(refused.httpStatus, 402);
    assertEquals(refused.usage, { credits: {}, evidence: {} });
    const failed = await run("v2/rigging", "task-failed");
    assertEquals(failed.httpStatus, 500);
    assertEquals(failed.isProviderError, true);
    assertEquals(failed.usage, { credits: {}, evidence: {} });
    const error = (failed.output as Record<string, Json>).task_error;
    assertEquals((error as Record<string, Json>).code, "model_not_riggable");
    const withheld = await run(
        "creative-lab/keychain/v1/prototype",
        "creative-lab-withheld",
    );
    assertEquals(withheld.httpStatus, 403);
    assertEquals(withheld.usage, { credits: {}, evidence: {} });
});

Deno.test("meshy: a failing task read throws rather than abandoning a paid task", async () => {
    await assertRejects(
        () => run("v2/text-to-3d", "poll-unavailable"),
        Error,
        "503",
    );
});

Deno.test("meshy: the wire carries bearer auth and the documented defaults, and honors Retry-After", async () => {
    const unit = await testSealedUnit("meshy#v2/image-to-3d");
    const url = unit.doc.request.url;
    assertEquals(url, "https://api.meshy.ai/openapi/v2/image-to-3d");
    const replay = replayFetch(
        await loadFixture(`${HERE}fixtures/synthetic-task-succeeded.json`),
        { "request.url": url, "request.origin": new URL(url).origin },
    );
    const sent: RequestInit[] = [];
    const waits: number[] = [];
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "test-key" }),
            fetch: (input, init) => {
                sent.push(init ?? {});
                return replay(input, init);
            },
        }),
        sleep: (ms) => {
            waits.push(ms);
            return Promise.resolve();
        },
    });
    await (await engine.load(unit)).run(inputFor("v2/image-to-3d"));
    assertEquals(
        (sent[0].headers as Record<string, string>).Authorization,
        "Bearer test-key",
    );
    assertEquals(JSON.parse(sent[0].body as string), {
        image_url: "https://example.test/photo.jpg",
        texture_model: "meshy-7",
        ai_model: "latest",
        should_texture: true,
        texture_resolution: "2k",
        geometry_resolution: "standard",
    });
    assertEquals(waits, [3000, 3000]);
});

Deno.test("meshy: one lifecycle pair serves every task endpoint", async () => {
    const docs = Object.values((await testBundle()).endpoints)
        .filter((d) =>
            d.id.startsWith("meshy#") && d.id !== `meshy#${LIBRARY}`
        );
    assertEquals(docs.length, 38);
    assertEquals(
        new Set(docs.map((d) => JSON.stringify(d.lifecycle))).size,
        1,
    );
});

Deno.test({
    name: "meshy: live free animation library lookup",
    ignore: liveSkip("meshy"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit(`meshy#${LIBRARY}`),
            input: { queryParams: { search: "wave" } },
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
        assertEquals(result.usage.credits, {});
    },
});

import { assert, assertAlmostEquals, assertEquals } from "@std/assert";
import { fromFileUrl } from "@std/path";
import type { Json } from "@shared/core";
import {
    estimateEndpoint,
    loadFixture,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";

/**
 * The Flagship generation (Kling 4.5 Preview, 4.0, 4.0 Flash, Image 4.0):
 * its own credit pools, billing seconds from `usage`, the input + output
 * rule for video references, HDR surcharges and per-image billing. The
 * lifecycle itself is proven by lifecycle.test.ts. Chains are SYNTHETIC,
 * shaped after the query-task docs read 2026-12-25.
 */

const fixture = (name: string) =>
    loadFixture(
        fromFileUrl(new URL(`./fixtures/${name}.json`, import.meta.url)),
    );

const prompt = { type: "prompt", text: "the cat stretches and yawns" };
const image = (type: string) => ({
    type,
    url: "https://example.test/cat.png",
    id: "image_1",
});
const video = (type: string) => ({ type, url: "https://example.test/a.mp4" });

/**
 * THE LITERAL RATE TABLE: [endpoint, body, estimated credits, settled
 * counts, settled credits] on the shared chain (6 billed output seconds,
 * 11.5 input seconds, three images). Units typed by hand from
 * https://kling.ai/document-api/pricing/base/video and .../base/image
 * (2026-12-25).
 */
const ROWS: [string, Json, number, Record<string, number>, number][] = [
    // Kling's defaults: 1080p, 10 s, SDR
    ["text-to-video/kling-4.0", { prompt: "a cat" }, 15, { "1080p": 6 }, 9],
    [
        "text-to-video/kling-4.0",
        {
            prompt: "a cat",
            settings: { resolution: "4k", dynamic_range: "hdr", duration: 6 },
        },
        24, // 6 x 3.5 + 6 x 0.5
        { "4k": 6, "4k_hdr": 6 },
        24,
    ],
    // 720p has no HDR line; Kling rejects the pair for free
    [
        "text-to-video/kling-4.0",
        {
            prompt: "a cat",
            settings: { resolution: "720p", dynamic_range: "hdr", duration: 6 },
        },
        6,
        { "720p": 6 },
        6,
    ],
    [
        "image-to-video/kling-4.0",
        {
            contents: [prompt, image("first_frame"), image("middle_frame")],
            settings: { dynamic_range: "hdr", duration: 6 },
        },
        10.8, // 6 x 1.5 + 6 x 0.3
        { "1080p": 6, "1080p_hdr": 6 },
        10.8,
    ],
    [
        "omni-video/kling-4.0",
        {
            contents: [prompt, image("refer_image")],
            settings: { duration: 6 },
        },
        9,
        { "1080p": 6 },
        9,
    ],
    // 11.5 s of input outlasts 6 s of output: input + output seconds, billed
    // in whole seconds; the hold assumes the 30 s input ceiling
    [
        "omni-video/kling-4.0",
        {
            contents: [prompt, video("feature_video")],
            settings: { resolution: "4k", dynamic_range: "hdr", duration: 6 },
        },
        78.6, // 36 x 2.1 + 6 x 0.5
        { "4k_with_video": 17.5, "4k_hdr": 6 },
        40.8, // 18 x 2.1 + 6 x 0.5
    ],
    [
        "text-to-video/kling-4.0-flash",
        { prompt: "a cat" },
        6,
        { SECOND: 6 },
        3.6,
    ],
    [
        "image-to-video/kling-4.0-flash",
        {
            contents: [prompt, {
                type: "first_frame",
                url: "https://example.test/cat.png",
            }],
        },
        6,
        { SECOND: 6 },
        3.6,
    ],
    [
        "omni-video/kling-4.0-flash",
        { contents: [prompt, video("base_video")], settings: { duration: 6 } },
        10.4, // 26 x 0.4
        { "720p_with_video": 17.5 },
        7.2, // 18 x 0.4
    ],
    // Kling's defaults: 1080p, 30 s
    [
        "text-to-video/kling-4.5-preview",
        { prompt: "a cat" },
        47.1,
        { "1080p": 6 },
        9.42,
    ],
    [
        "image-to-video/kling-4.5-preview",
        {
            contents: [prompt, image("refer_image")],
            settings: { resolution: "480p", duration: 6 },
        },
        2.52,
        { "480p": 6 },
        2.52,
    ],
    // the draft's length is unknown: the 45 s ceiling is held
    [
        "draft-to-video/kling-4.5-preview",
        { draft_id: "v-1" },
        70.65,
        { SECOND: 6 },
        9.42,
    ],
    [
        "image-generation/kling-4.0",
        { contents: [prompt] },
        16,
        { "2k": 3, reference_image: 0 },
        48,
    ],
    [
        "image-generation/kling-4.0",
        {
            contents: [prompt, image("refer_image"), image("refer_image")],
            settings: {
                result_type: "series",
                series_amount: "auto",
                resolution: "8k",
            },
        },
        401.6, // 10 x 40 + 2 x 0.8
        { "8k": 3, reference_image: 2 },
        121.6,
    ],
    [
        "long-image-generation/kling-4.0",
        {
            contents: [prompt, image("refer_image")],
            settings: { skill: "ecommerce", resolution: "2k" },
        },
        140.8, // medium is Kling's default length
        { ecommerce_medium_2k: 3, reference_image: 1 },
        420.8,
    ],
    [
        "long-image-generation/kling-4.0",
        { contents: [prompt], settings: { skill: "webpage" } },
        140,
        { webpage_1k: 3, reference_image: 0 },
        420,
    ],
];

const isImage = (id: string) => id.includes("image-generation");
const poolOf = (id: string) =>
    isImage(id) ? "flagship_image" : "flagship_video";

Deno.test("kling flagship: the rate table names exactly the eleven 4.x endpoints", async () => {
    const bundle = await testBundle();
    assertEquals(
        Object.keys(bundle.endpoints)
            .filter((id) => id.startsWith("kling#") && id.includes("/kling-4."))
            .sort(),
        [...new Set(ROWS.map(([id]) => "kling#" + id))].sort(),
    );
    assertEquals(new Set(ROWS.map(([id]) => id)).size, 11);
    // the older models keep spending from the Advanced package only
    assertEquals(
        Object.keys(
            bundle.endpoints["kling#text-to-video/kling-3.0"].usage
                .credits,
        ),
        ["default"],
    );
});

for (const [index, [id, body, held, counts, credits]] of ROWS.entries()) {
    Deno.test(`kling flagship rate ${index + 1}: ${id}`, async () => {
        const unit = await testSealedUnit("kling#" + id);
        const estimate = await estimateEndpoint(unit, { body });
        assertEquals(Object.keys(estimate.credits), [poolOf(id)]);
        assertAlmostEquals(estimate.credits[poolOf(id)], held, 1e-9);

        const result = await runEndpoint({
            unit,
            input: { body },
            mode: "replay",
            fixture: await fixture(
                isImage(id)
                    ? "synthetic-image-succeeded"
                    : "synthetic-flagship-succeeded",
            ),
        });
        assertEquals(result.httpStatus, 200);
        assertEquals(result.usage.evidence, counts);
        assertEquals(Object.keys(result.usage.credits), [poolOf(id)]);
        assertAlmostEquals(result.usage.credits[poolOf(id)], credits, 1e-9);
    });
}

Deno.test("kling flagship: a unit receipt claims the Flagship pool", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("kling#text-to-video/kling-4.0"),
        input: { body: { prompt: "a cat" } },
        mode: "replay",
        fixture: await fixture("synthetic-flagship-billed"),
    });
    assertEquals(result.usage, {
        credits: { flagship_video: 9 },
        evidence: { "1080p": 6 },
    });
    assert(!("billing" in (result.output as Record<string, Json>)));
});

Deno.test("kling flagship: without usage the file's own duration settles, rounded", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("kling#text-to-video/kling-4.5-preview"),
        input: { body: { prompt: "a cat" } },
        mode: "replay",
        fixture: await fixture("synthetic-task-succeeded"),
    });
    assertEquals(result.usage.evidence, { "1080p": 5 });
});

Deno.test("kling flagship: a 480p draft hands back its draft_id and deadline", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("kling#text-to-video/kling-4.5-preview"),
        input: { body: { prompt: "a cat", settings: { resolution: "480p" } } },
        mode: "replay",
        fixture: await fixture("synthetic-draft-succeeded"),
    });
    assertEquals(result.usage.evidence, { "480p": 6 });
    const [draft] = (result.output as Record<string, Json>)
        .outputs as Record<string, Json>[];
    assertEquals(draft.id, "v-926151964131065926");
    assertEquals(draft.expires_at, 1796781696000);
});

Deno.test("kling flagship: the schemas refuse what the model does not take", async () => {
    const refused: [string, Json][] = [
        // Omni needs the length stated
        ["omni-video/kling-4.0", { contents: [prompt] }],
        // Flash is 720p, 20 s, first frame only
        [
            "text-to-video/kling-4.0-flash",
            { prompt: "a", settings: { duration: 21 } },
        ],
        [
            "text-to-video/kling-4.0-flash",
            { prompt: "a", settings: { resolution: "1080p" } },
        ],
        [
            "image-to-video/kling-4.0-flash",
            { contents: [prompt, image("last_frame")] },
        ],
        // account-level library items are not exposed
        [
            "omni-video/kling-4.0",
            {
                contents: [prompt, {
                    type: "element",
                    element_id: "1",
                    id: "e",
                }],
                settings: { duration: 5 },
            },
        ],
        ["long-image-generation/kling-4.0", { contents: [prompt] }],
    ];
    for (const [id, body] of refused) {
        const unit = await testSealedUnit("kling#" + id);
        const error = await estimateEndpoint(unit, { body }).then(
            () => undefined,
            (e: Error) => e,
        );
        assert(
            String(error).includes("INVALID_INPUT"),
            `${id} accepted ${JSON.stringify(body)}`,
        );
    }
});

import { assertAlmostEquals, assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import type { Json } from "@shared/core";
import {
    estimateEndpoint,
    loadFixture,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";
import { directTransport, Engine } from "@agent-flow/connector-engine";

/**
 * The Seedream suite. Chains are SYNTHETIC, built from the documented
 * response (docs.byteplus.com ModelArk/1541523, read 2026-12-25); dollar
 * amounts are typed from the price table (1544106), never derived.
 */

const IMG = "bytedance#v1/image/";
const EPS = 1e-9;
const REF = "https://images.example.com/a.png";
type Body = Record<string, Json>;

async function run(slug: string, body: Body, name: string) {
    return runEndpoint({
        unit: await testSealedUnit(IMG + slug),
        input: { body },
        mode: "replay",
        fixture: await loadFixture(
            fromFileUrl(new URL(`./fixtures/${name}.json`, import.meta.url)),
        ),
    });
}
const hold = async (slug: string, body: Body) =>
    (await estimateEndpoint(await testSealedUnit(IMG + slug), { body }))
        .credits.default;

Deno.test("bytedance images: seven synchronous endpoints, no task lifecycle", async () => {
    const bundle = await testBundle();
    const docs = Object.values(bundle.endpoints).filter((d) =>
        d.id.startsWith(IMG)
    );
    assertEquals(docs.map((d) => d.id.slice(IMG.length)).sort(), [
        "seedream-5.0-flash",
        "seedream-5.0-flash-layers",
        "seedream-5.0-lite",
        "seedream-5.0-pro",
        "seedream-5.0-pro-layers",
        "seedream-5.5",
        "seedream-5.5-layers",
    ]);
    for (const doc of docs) assertEquals(doc.lifecycle, undefined, doc.id);
});

Deno.test("bytedance images: the wire body carries the pinned model and the layer switch", async () => {
    const want: Record<string, [string, boolean]> = {
        "seedream-5.5": ["dola-seedream-5-5-261028", false],
        "seedream-5.5-layers": ["dola-seedream-5-5-261028", true],
        "seedream-5.0-pro": ["dola-seedream-5-0-pro-260628", false],
        "seedream-5.0-pro-layers": ["dola-seedream-5-0-pro-260628", true],
        "seedream-5.0-flash": ["dola-seedream-5-0-flash-260915", false],
        "seedream-5.0-flash-layers": ["dola-seedream-5-0-flash-260915", true],
        "seedream-5.0-lite": ["seedream-5-0-lite-260128", false],
    };
    for (const [slug, [model, layers]] of Object.entries(want)) {
        let sent: Body = {};
        const loaded = await new Engine({
            transport: directTransport({
                params: () => Promise.resolve({ apiKey: "k" }),
                fetch: (_url, init) => {
                    sent = JSON.parse(String((init as RequestInit).body));
                    return Promise.resolve(
                        new Response('{"error":{"message":"x"}}', {
                            status: 400,
                        }),
                    );
                },
            }),
        }).load(await testSealedUnit(IMG + slug));
        await loaded.run({ body: layers ? { image: REF } : { prompt: "p" } });
        assertEquals(sent.model, model, slug);
        assertEquals(sent.layer_decomposition === true, layers, slug);
    }
});

Deno.test("bytedance images: a single image bills its size tier and its inputs", async () => {
    const body = { prompt: "p", image: [REF, REF, REF] };
    const cost = async (slug: string) =>
        (await run(slug, body, "synthetic-image")).usage.credits.default;
    // 2048x2048 from three input images
    assertAlmostEquals(await cost("seedream-5.5"), 0.035 + 3 * 0.008, EPS);
    assertAlmostEquals(await cost("seedream-5.0-pro"), 0.09 + 2 * 0.003, EPS);
    assertAlmostEquals(await cost("seedream-5.0-flash"), 0.018, EPS);
});

Deno.test("bytedance images: layers bill one by one, each on its own tier", async () => {
    const cost = async (slug: string) =>
        (await run(slug, { image: REF }, "synthetic-image-layers"))
            .usage.credits.default;
    // two images over 1.5K, one under
    assertAlmostEquals(
        await cost("seedream-5.5-layers"),
        2 * 0.035 + 0.02 + 0.008,
        EPS,
    );
    assertAlmostEquals(
        await cost("seedream-5.0-pro-layers"),
        2 * 0.045 + 0.0225,
        EPS,
    );
    assertAlmostEquals(
        await cost("seedream-5.0-flash-layers"),
        3 * 0.018,
        EPS,
    );
});

Deno.test("bytedance images: a set bills only the images that came back", async () => {
    const body = {
        prompt: "a three-panel storyboard",
        sequential_image_generation: "auto",
        sequential_image_generation_options: { max_images: 3 },
    };
    const result = await run("seedream-5.0-lite", body, "synthetic-image-set");
    assertAlmostEquals(result.usage.credits.default, 2 * 0.035, EPS);
    assertAlmostEquals(
        await hold("seedream-5.0-lite", body),
        3 * 0.035,
        EPS,
    );
    assertAlmostEquals(
        await hold("seedream-5.0-lite", { prompt: "p" }),
        0.035,
        EPS,
    );
});

Deno.test("bytedance images: the hold follows size, inputs and the layer cap", async () => {
    const p = { prompt: "p" };
    const cases: [string, Body, number][] = [
        ["seedream-5.5", p, 0.035],
        ["seedream-5.5", { ...p, size: "1.5K", image: REF }, 0.02 + 0.008],
        ["seedream-5.5", { ...p, size: "2880x2880" }, 0.079],
        ["seedream-5.0-pro", { ...p, size: "1K" }, 0.045],
        ["seedream-5.0-pro", { ...p, image: [REF, REF] }, 0.09 + 0.003],
        ["seedream-5.5-layers", { image: REF }, 30 * 0.035 + 0.008],
        [
            "seedream-5.5-layers",
            {
                image: REF,
                size: "1K",
                layer_decomposition_options: { max_images: 5 },
            },
            5 * 0.02 + 0.008,
        ],
        ["seedream-5.0-pro-layers", { image: REF, size: "1.5K" }, 17 * 0.0225],
        ["seedream-5.0-flash-layers", { image: REF }, 17 * 0.018],
    ];
    for (const [slug, body, dollars] of cases) {
        assertAlmostEquals(
            await hold(slug, body),
            dollars,
            EPS,
            `${slug} ${JSON.stringify(body)}`,
        );
    }
});

Deno.test("bytedance images: bad sizes and non-https references are refused before the wire", async () => {
    for (
        const body of <Body[]> [
            { prompt: "p", size: "4K" },
            { prompt: "p", size: "105K" },
            { prompt: "p", size: "2048" },
            { prompt: "p", image: "data:image/png;base64,AA" },
            { prompt: "p", image: Array(11).fill(REF) },
            { prompt: "p", stream: true },
        ]
    ) {
        await assertRejects(
            () => hold("seedream-5.5", body),
            Error,
            "INVALID_INPUT",
            JSON.stringify(body),
        );
    }
});

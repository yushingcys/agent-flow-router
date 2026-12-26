import {
    assert,
    assertAlmostEquals,
    assertEquals,
    assertRejects,
} from "@std/assert";
import { fromFileUrl } from "@std/path";
import type { Json } from "@shared/core";
import {
    estimateEndpoint,
    loadFixture,
    runEndpoint,
    testSealedUnit,
} from "@shared/testing";

/** Context, Decisions and Embeddings. Chains are SYNTHETIC, built from
 *  docs.perplexity.ai/openapi.json (read 2026-12-25); dollar amounts are
 *  typed from the published prices, never derived from the doc. */

const EPS = 1e-12;

async function run(id: string, name: string, body: Record<string, Json>) {
    return runEndpoint({
        unit: await testSealedUnit(id),
        input: { body },
        mode: "replay",
        fixture: await loadFixture(
            fromFileUrl(new URL(`./fixtures/${name}.json`, import.meta.url)),
        ),
    });
}
const estimate = async (id: string, body: Record<string, Json>) =>
    await estimateEndpoint(await testSealedUnit(id), { body });

const CONTEXT = "perplexity#v1/context";
const DECISIONS = "perplexity#v1/decisions";
const EMBED = "perplexity#v1/embeddings";
const CONTEXTUAL = "perplexity#v1/contextualizedembeddings";

Deno.test("perplexity context: failed URLs are free, the vendor's cost settles", async () => {
    const body = {
        urls: ["https://example.com/post", "https://example.com/gone"],
        criteria: { on_topic: { type: "noul", instructions: "On topic?" } },
    };
    const result = await run(CONTEXT, "synthetic-context", body);
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage.credits, { default: 0.00101 });
    assertEquals(result.usage.evidence, {
        fetched_url: 1,
        criteria_token: 348,
    });
    const usage = (result.output as Record<string, Json>).usage;
    assert(!("cost" in (usage as Record<string, Json>)));

    assertEquals((await estimate(CONTEXT, body)).evidence, {
        fetched_url: 2,
        criteria_token: 512_000,
    });
    assertEquals(
        (await estimate(CONTEXT, { urls: body.urls })).evidence,
        { fetched_url: 2 },
    );
});

const CLAIM = {
    state: "Claim: JWST launched in December 2021.",
    questions: { supported: { type: "noul", instructions: "Is it true?" } },
};

Deno.test("perplexity decisions: input tokens at the model's rate plus grounding searches", async () => {
    const body = { ...CLAIM, mode: "web_grounding" };
    const result = await run(DECISIONS, "synthetic-decisions", body);
    assertEquals(result.usage.evidence, { input_token: 1663, web_search: 1 });
    assertAlmostEquals(
        result.usage.credits.default,
        1663 * 0.02 / 1e6 + 0.001,
        EPS,
    );
    const flash = await run(DECISIONS, "synthetic-decisions", {
        ...body,
        model: "pplx-decider-flash-v1.3",
    });
    assertAlmostEquals(
        flash.usage.credits.default,
        1663 * 0.01 / 1e6 + 0.001,
        EPS,
    );
});

Deno.test("perplexity decisions: the hold bounds text, images and grounding", async () => {
    const plain = await estimate(DECISIONS, CLAIM);
    const bytes = JSON.stringify([CLAIM.state, CLAIM.questions]).length;
    assertEquals(plain.evidence, { input_token: bytes });

    // an image holds its 2,048-tile limit, not its base64 length
    const image = await estimate(DECISIONS, {
        state: [{
            type: "image_url",
            image_url: { url: "data:image/png;base64," + "A".repeat(100_000) },
        }],
        questions: CLAIM.questions,
    });
    assert(image.evidence.input_token < 2048 + 500);
    assert(image.evidence.input_token > 2048);

    const page = await estimate(DECISIONS, {
        state: "https://example.com/jwst",
        questions: CLAIM.questions,
        mode: "web_grounding",
    });
    assertEquals(page.evidence.web_search, 1);
    assertEquals(page.evidence.fetch_url, 1);
    assert(page.evidence.input_token > 60_000);
});

Deno.test("perplexity decisions: a deprecated or alias model is refused before the wire", async () => {
    for (const model of ["pplx-decider-latest", "pplx-decider-flash-v1.2"]) {
        await assertRejects(
            () => estimate(DECISIONS, { ...CLAIM, model }),
            Error,
            "INVALID_INPUT",
        );
    }
});

Deno.test("perplexity embeddings: each model bills its own text or image rate", async () => {
    const image = [{ type: "image", image: "data:image/png;base64,AAEC" }];
    for (
        const [id, model, input, dollars] of <[
            string,
            string,
            Json,
            number,
        ][]> [
            [EMBED, "pplx-embed-v2-context-0.6b", "a", 0.02],
            [EMBED, "pplx-embed-v2-context-0.6b", image, 0.4],
            [EMBED, "pplx-embed-v2-context-9b", [["a", "b"]], 0.12],
            [EMBED, "pplx-embed-v2-context-9b", image, 0.42],
            [EMBED, "pplx-embed-v1-0.6b", ["a", "b"], 0.004],
            [EMBED, "pplx-embed-v1-4b", "a", 0.03],
            [CONTEXTUAL, "pplx-embed-context-v1-0.6b", [["a"]], 0.008],
            [CONTEXTUAL, "pplx-embed-context-v1-4b", [["a"]], 0.05],
        ]
    ) {
        const result = await run(id, "synthetic-embeddings", { model, input });
        assertAlmostEquals(
            result.usage.credits.default,
            dollars,
            1e-9,
            `${model} ${JSON.stringify(input)}`,
        );
    }
});

Deno.test("perplexity embeddings: the hold is the text's bytes, capped at the request limit", async () => {
    const tokens = async (input: Json) =>
        (await estimate(EMBED, {
            model: "pplx-embed-v2-context-0.6b",
            input,
        })).evidence;
    assertEquals(await tokens("héllo"), { v2_small_text: 8 });
    assertEquals(await tokens("a".repeat(200_000)), { v2_small_text: 120_000 });
    assertEquals(
        await tokens([{ type: "image", image: "data:image/png;base64,AA" }]),
        { v2_small_image: 120_000 },
    );
});

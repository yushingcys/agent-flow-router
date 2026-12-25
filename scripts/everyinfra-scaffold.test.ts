import { assertEquals } from "@std/assert";
import { fromFileUrl, join, relative } from "@std/path";
import { walk } from "@std/fs";
import { generate, type Spec } from "./everyinfra-scaffold.ts";

const root = fromFileUrl(new URL("../connectors/everyinfra/", import.meta.url));

/** One capability per branch of the generator. */
const SAMPLE = [
    "ai_answers/answer",
    "amazon/product_competitors",
    "ebay/seller_feedback",
    "eventbrite/popular_cities",
    "jd/shop",
    "reddit/posts_batch",
    "tiktok/search",
    "yahoo_finance/search",
    "youtube/transcript",
    "zhihu/hot_list",
];

Deno.test("everyinfra:scaffold regenerates the committed files byte for byte", async () => {
    const spec: Spec = JSON.parse(
        await Deno.readTextFile(join(root, "spec.json")),
    );
    const sample = spec.capabilities.filter((cap) =>
        SAMPLE.includes(`${cap.platform}/${cap.action}`)
    );
    assertEquals(sample.length, SAMPLE.length);
    const dir = await Deno.makeTempDir();
    try {
        let seen = 0;
        await generate(sample, dir);
        for await (const file of walk(dir, { includeDirs: false })) {
            const path = relative(dir, file.path);
            assertEquals(
                await Deno.readTextFile(file.path),
                await Deno.readTextFile(join(root, "endpoints", path)),
                path,
            );
            seen++;
        }
        // eventbrite/popular_cities takes no params, so it has no inputs.ts
        assertEquals(seen, SAMPLE.length * 2 - 1);
    } finally {
        await Deno.remove(dir, { recursive: true });
    }
});

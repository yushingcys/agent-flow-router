import { assert, assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import type { Json, RunInput } from "@shared/core";
import {
    estimateEndpoint,
    liveSkip,
    loadFixture,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";
import spec from "./spec.json" with { type: "json" };

const fixtures = fromFileUrl(new URL("./fixtures/", import.meta.url));
const fixture = (name: string) =>
    loadFixture(`${fixtures}synthetic-${name}.json`);

/** Receipt fields that show our balance and must never reach a caller. */
const RECEIPT = ["billing", "billed_units", "quota", "refund", "refund_state"];

Deno.test("everyinfra: every capability in the snapshot compiles to its route and price", async () => {
    const bundle = await testBundle();
    const ids = Object.keys(bundle.endpoints).filter((id) =>
        id.startsWith("everyinfra#")
    );
    assertEquals(ids.length, spec.capabilities.length);
    for (const cap of spec.capabilities) {
        const route = `${cap.platform}/${cap.action}`;
        const doc = bundle.endpoints[`everyinfra#${route}`];
        assert(doc, route);
        assertEquals(
            doc.request.url,
            `https://api.everyinfra.com/api/v1/social/${route}`,
        );
        assertEquals(doc.lifecycle !== undefined, cap.async, route);
        const model = doc.usage.model;
        const lines = model.kind === "COMPOSITE"
            ? Object.values(model.components)
            : [model];
        const [line] = lines;
        assert("consumes" in line, route);
        assertEquals(line.consumes, {
            credit: "default",
            amount: cap.credits,
        }, route);
        assertEquals(
            line.kind === "PER_UNIT" ? line.every : 0,
            cap.rowsPerUnit ?? 1,
            route,
        );
    }
});

/** One call per usage model and per distinct request or paging shape:
 *  [name, endpoint, fixture, input, held credits, settled credits, evidence]. */
const CASES: [
    string,
    string,
    string,
    RunInput,
    number,
    number,
    Record<string, number>,
][] = [
    [
        "a list is one PAGE, the next one read by page_token",
        "ebay/seller_feedback",
        "page",
        { body: { seller: "musicmagpie", page_token: "synthetic-token-1" } },
        48,
        48,
        { PAGE: 1 },
    ],
    [
        "a single object is one RESULT",
        "bilibili/profile",
        "object",
        { body: { user_id: "946974" } },
        40,
        40,
        { RESULT: 1 },
    ],
    [
        "rows are charged per started block of rows asked for",
        "douyin/search",
        "row-blocks",
        { body: { keyword: "城市骑行", limit: 25 } },
        1800,
        1800,
        { RESULT: 30 },
    ],
    [
        "a page asked for directly holds pages 1 to N, the receipt settles",
        "jd/shop",
        "direct-page",
        { body: { shop_id: "1000004259", limit: 60, page: 3 } },
        2074 * 9,
        2074 * 8,
        { RESULT: 192 },
    ],
    [
        "a batch is charged per array element, missed targets are free",
        "reddit/posts_batch",
        "array-targets",
        {
            body: {
                urls: ["aaa", "bbb", "zzz"].map((id) =>
                    `https://www.reddit.com/r/test/comments/${id}/`
                ),
            },
        },
        120,
        80,
        { RESULT: 2 },
    ],
    [
        "a param value can change the block size",
        "tiktok/search",
        "profile-rows",
        { body: { keyword: "gardening", content_type: "profile" } },
        400,
        400,
        { profile_rows: 10 },
    ],
    [
        "a transcript add-on is a second line",
        "youtube/transcript",
        "transcript",
        {
            body: {
                url: "https://www.youtube.com/watch?v=TQUqnOtUC_M",
                preset: "chapters",
            },
        },
        328,
        328,
        { transcript: 1, postprocess: 2 },
    ],
    [
        "a job is started, polled and settled net of its refund",
        "ai_answers/answer",
        "job",
        {
            body: {
                prompts: ["best crm", "best erp"],
                engines: ["chatgpt", "gemini"],
            },
        },
        360,
        270,
        { RESULT: 3 },
    ],
];

for (const [name, route, file, input, held, settled, evidence] of CASES) {
    Deno.test(`everyinfra#${route} (synthetic): ${name}`, async () => {
        const unit = await testSealedUnit(`everyinfra#${route}`);
        assertEquals((await estimateEndpoint(unit, input)).credits, {
            default: held,
        });
        const result = await runEndpoint({
            unit,
            input,
            mode: "replay",
            fixture: await fixture(file),
        });
        assertEquals(result.httpStatus, 200);
        // no `mismatch`: the receipt agrees with the pinned price
        assertEquals(result.usage, { credits: { default: settled }, evidence });
        const output = result.output as Record<string, Json>;
        assert(output.results !== undefined);
        for (const field of RECEIPT) assertEquals(output[field], undefined);
    });
}

Deno.test("everyinfra: without a limit the documented default is asked for and held", async () => {
    const rows = await testSealedUnit("everyinfra#douyin/search");
    assertEquals(
        await estimateEndpoint(rows, { body: { keyword: "x" } }),
        { credits: { default: 600 }, evidence: { RESULT: 10 } },
    );
    await assertRejects(() =>
        estimateEndpoint(rows, { body: { keyword: "x", limit: 51 } })
    );
    await assertRejects(() =>
        estimateEndpoint(rows, { body: { keyword: "x", nope: 1 } })
    );
});

Deno.test("everyinfra#eventbrite/popular_cities: a capability without params takes no body", async () => {
    const unit = await testSealedUnit("everyinfra#eventbrite/popular_cities");
    assertEquals(await estimateEndpoint(unit, {}), {
        credits: { default: 216 },
        evidence: { RESULT: 18 },
    });
});

Deno.test("everyinfra: a call that finds nothing bills nothing", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("everyinfra#ebay/seller_feedback"),
        input: { body: { seller: "nobody" } },
        mode: "replay",
        fixture: await fixture("empty"),
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage, { credits: {}, evidence: { PAGE: 0 } });
});

Deno.test("everyinfra: a failed job is an error and bills nothing", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("everyinfra#ai_answers/answer"),
        input: { body: { prompts: ["best crm"], engines: ["chatgpt"] } },
        mode: "replay",
        fixture: await fixture("job-failed"),
    });
    // the poll answered 200; the job itself failed and was refunded
    assertEquals(result.httpStatus, 502);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    const error = result.output as { code: string; message: string };
    assertEquals(error.code, "job_failed");
    assertEquals(error.message, "The data could not be fetched right now");
});

Deno.test("everyinfra: a 422 digests error.message and bills nothing", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("everyinfra#ebay/seller_feedback"),
        input: { body: { seller: "?" } },
        mode: "replay",
        fixture: await fixture("invalid-value"),
    });
    assertEquals(result.httpStatus, 422);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    const error = result.output as { code: string; message: string };
    assertEquals(error.code, "invalid_value");
    assertEquals(
        error.message,
        "seller must be an eBay username or a store link",
    );
});

Deno.test({
    name: "everyinfra#bilibili/profile live",
    ignore: liveSkip("everyinfra"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit("everyinfra#bilibili/profile"),
            input: { body: { user_id: "946974" } },
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
        assertEquals(result.usage.credits, { default: 40 });
    },
});

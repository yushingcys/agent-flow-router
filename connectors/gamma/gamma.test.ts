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
 * THE gamma suite. ALL chains are SYNTHETIC: no Gamma key was available on
 * 2026-12-25. Replace them with `deno task record` output once one exists.
 * Expected credits are typed by hand from Gamma's price tables.
 */

const HERE = fromFileUrl(new URL("./", import.meta.url));
const INPUTS = JSON.parse(
    await Deno.readTextFile(`${HERE}test-inputs.json`),
) as Record<string, Record<string, Json>>;
const AGENT = "v1.0/agent/generations";
const MULTI_PAGE = "v1.0/agent/generations/multi-page";
const CLASSIC = "v1.0/generations";
const THEMES = "v1.0/themes";

const fixture = (name: string) =>
    loadFixture(`${HERE}fixtures/synthetic-${name}.json`);

const run = async (
    path: string,
    name: string,
    input: RunInput = { body: INPUTS[path] },
) => runEndpoint({
    unit: await testSealedUnit(`gamma#${path}`),
    input,
    mode: "replay",
    fixture: await fixture(name),
});

/** The body that actually leaves, after defaults and toRequest. */
const sentBody = async (path: string, name: string, body: Json) => {
    const unit = await testSealedUnit(`gamma#${path}`);
    const url = unit.doc.request.url;
    const replay = replayFetch(await fixture(name), {
        "request.url": url,
        "request.origin": new URL(url).origin,
    });
    const sent: RequestInit[] = [];
    const engine = new Engine({
        transport: directTransport({
            params: () => Promise.resolve({ apiKey: "test-key" }),
            fetch: (input, init) => {
                sent.push((init ?? {}) as RequestInit);
                return replay(input, init);
            },
        }),
        sleep: () => Promise.resolve(),
    });
    await (await engine.load(unit)).run({ body });
    assertEquals(
        (sent[0].headers as Record<string, string>)["X-API-KEY"],
        "test-key",
    );
    return JSON.parse(sent[0].body as string);
};

const hold = async (body: Record<string, Json>) =>
    (await estimateEndpoint(await testSealedUnit(`gamma#${CLASSIC}`), {
        body: { inputText: "A topic", textMode: "generate", ...body },
    })).credits.default;

Deno.test("gamma: three generators and the theme list", async () => {
    assertEquals(
        Object.keys((await testBundle()).endpoints)
            .filter((id) => id.startsWith("gamma#")).sort(),
        [AGENT, MULTI_PAGE, CLASSIC, THEMES].map((p) => `gamma#${p}`).sort(),
    );
});

Deno.test("gamma: every generator returns its links and bills Gamma's own figure", async () => {
    for (
        const [path, name, credits] of [
            [AGENT, "agent-succeeded", 87],
            [MULTI_PAGE, "agent-succeeded", 87],
            [CLASSIC, "classic-succeeded", 22],
        ] as const
    ) {
        const result = await run(path, name);
        assertEquals(result.httpStatus, 200, path);
        assertEquals(result.usage, {
            credits: { default: credits },
            evidence: { CREDIT: credits },
        }, path);
        const output = result.output as Record<string, Json>;
        assert((output.exportUrl as string).startsWith("https://"), path);
        // the charge is absorbed and our balance never leaves
        assert(!("credits" in output), path);
    }
});

Deno.test("gamma: a failed job settles on Gamma's own status, free, without our balance", async () => {
    const result = await run(AGENT, "agent-failed");
    assertEquals(result.httpStatus, 504);
    assertEquals(result.isProviderError, true);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    assert(!JSON.stringify(result.output).includes("remaining"));
    const refused = await run(AGENT, "create-rejected");
    assertEquals(refused.httpStatus, 403);
    assertEquals(refused.usage, { credits: {}, evidence: {} });
});

Deno.test("gamma: a job without a credit figure bills nothing", async () => {
    const result = await run(AGENT, "agent-no-credit-figure");
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage.credits, {});
});

Deno.test("gamma: a failing status read throws rather than abandoning a paid job", async () => {
    await assertRejects(
        () => run(MULTI_PAGE, "status-unavailable"),
        Error,
        "503",
    );
});

Deno.test("gamma: agent runs never reach the shared workspace's connectors", async () => {
    for (const path of [AGENT, MULTI_PAGE]) {
        const body = await sentBody(path, "agent-succeeded", INPUTS[path]);
        assertEquals(body.disableConnectors, true, path);
        assertEquals(body.sharingOptions, { externalAccess: "view" }, path);
    }
    // and a caller cannot turn them back on, or name another gamma
    const extras: Record<string, Json>[] = [
        { disableConnectors: false },
        { templateId: "g_1" },
    ];
    for (const extra of extras) {
        await assertRejects(
            () =>
                run(AGENT, "agent-succeeded", {
                    body: { prompt: "a deck", ...extra },
                }),
            Error,
        );
    }
});

Deno.test("gamma: classic names the cheapest image model when the caller names none", async () => {
    const body = await sentBody(CLASSIC, "classic-succeeded", {
        inputText: "Tea",
        textMode: "generate",
        sharingOptions: { externalAccess: "noAccess" },
    });
    assertEquals(body, {
        inputText: "Tea",
        textMode: "generate",
        numCards: 10,
        cardSplit: "auto",
        imageOptions: { source: "aiGenerated", model: "flux-2-klein" },
        sharingOptions: { externalAccess: "noAccess" },
    });
    const stock = await sentBody(CLASSIC, "classic-succeeded", {
        inputText: "Tea",
        textMode: "generate",
        imageOptions: { source: "pexels" },
    });
    assertEquals(stock.imageOptions, { source: "pexels" });
});

Deno.test("gamma: the classic hold is 3 credits a card plus one image a card", async () => {
    // default: 10 cards, flux-2-klein at 2
    assertEquals(await hold({}), 50);
    assertEquals(
        await hold({ numCards: 4, imageOptions: { source: "noImages" } }),
        12,
    );
    assertEquals(
        await hold({
            numCards: 5,
            imageOptions: { model: "gemini-3-pro-image-hd" },
        }),
        615,
    );
    // two breaks make three cards, whatever numCards says
    assertEquals(
        await hold({
            inputText: "One\n---\nTwo\n---\nThree",
            cardSplit: "inputTextBreaks",
            numCards: 40,
            imageOptions: { source: "noImages" },
        }),
        9,
    );
});

Deno.test("gamma: the theme list is built-in themes only, free", async () => {
    const result = await run(THEMES, "themes", { queryParams: { limit: 1 } });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage.credits, {});
});

Deno.test({
    name: "gamma: live free theme lookup",
    ignore: liveSkip("gamma"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit(`gamma#${THEMES}`),
            input: { queryParams: { limit: 1 } },
            mode: "live",
        });
        assertEquals(result.httpStatus, 200);
    },
});

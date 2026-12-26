import { assert, assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import {
    estimateEndpoint,
    liveSkip,
    loadFixture,
    runEndpoint,
    testSealedUnit,
} from "@shared/testing";

const fixtures = fromFileUrl(new URL("./fixtures/", import.meta.url));
const fixture = (name: string) => loadFixture(`${fixtures}${name}.json`);

Deno.test("scrape-do#scrape: the cost header settles the run", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("scrape-do#scrape"),
        input: {
            queryParams: {
                url: "https://example.com/",
                super: true,
                geoCode: "us",
                render: true,
                output: "markdown",
            },
        },
        mode: "replay",
        fixture: await fixture("synthetic-scrape-ok"),
    });
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage, {
        credits: { default: 25 },
        evidence: { CREDIT: 25 },
    });
    assertEquals(result.output, {
        statusCode: 200,
        content: "# Example Domain\n\nThis domain is for use in " +
            "documentation examples.",
    });
});

Deno.test("scrape-do#scrape: a charged target 404 is a result, not an error", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("scrape-do#scrape"),
        input: { queryParams: { url: "https://example.com/missing" } },
        mode: "replay",
        fixture: await fixture("synthetic-target-404"),
    });
    assertEquals(result.isProviderError, false);
    assertEquals(result.usage.credits, { default: 1 });
    assertEquals((result.output as { statusCode: number }).statusCode, 404);
});

Deno.test("scrape-do#scrape: a blocked fetch is a free provider error", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit("scrape-do#scrape"),
        input: { queryParams: { url: "https://example.com/" } },
        mode: "replay",
        fixture: await fixture("synthetic-blocked"),
    });
    assertEquals(result.httpStatus, 502);
    assertEquals(result.isProviderError, true);
    assertEquals(result.usage.credits, {});
    const output = result.output as { message: string; code: string };
    assert(output.message.startsWith("Blocked by DATADOME."));
    assertEquals(output.code, "BLOCKED_BY_WAF(DATADOME)");
});

Deno.test("scrape-do#scrape: a transport failure never quotes the token", async () => {
    const unit = await testSealedUnit("scrape-do#scrape");
    const error = await assertRejects(() =>
        runEndpoint({
            unit,
            input: { queryParams: { url: "https://example.com/" } },
            mode: "replay",
        })
    );
    assert(!String(error).includes("test-key"), String(error));
    assert(String(error).includes("Scrape.do did not answer"));
});

Deno.test("scrape-do#scrape: estimates follow the published rate table", async () => {
    const unit = await testSealedUnit("scrape-do#scrape");
    const cost = async (query: Record<string, unknown>) =>
        (await estimateEndpoint(unit, {
            queryParams: { url: "https://example.com", ...query } as never,
        })).credits.default;
    assertEquals(await cost({}), 1);
    assertEquals(await cost({ render: true }), 5);
    assertEquals(await cost({ fullScreenShot: true }), 5);
    assertEquals(await cost({ super: true }), 10);
    assertEquals(await cost({ super: true, render: true }), 25);
    assertEquals(await cost({ url: "https://www.google.co.uk/search" }), 10);
    assertEquals(await cost({ url: "https://uk.linkedin.com/in/x" }), 30);
    assertEquals(await cost({ url: "https://notlinkedin.com/" }), 1);
    assertEquals(
        await cost({ url: "https://example.com/?u=linkedin.com" }),
        1,
    );
});

Deno.test({
    name: "scrape-do#scrape live (gated on SCRAPE_DO_API_KEY)",
    ignore: liveSkip("scrape-do"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit("scrape-do#scrape"),
            input: { queryParams: { url: "https://example.com/" } },
            mode: "live",
        });
        assertEquals(result.isProviderError, false);
        assertEquals(result.usage.credits, { default: 1 });
    },
});

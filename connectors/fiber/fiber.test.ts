import { assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import {
    estimateEndpoint,
    loadFixture,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";

const fixtures = fromFileUrl(new URL("./fixtures/", import.meta.url));
const P = "fiber#";

const run = async (id: string, body: Record<string, unknown>, name: string) =>
    await runEndpoint({
        unit: await testSealedUnit(P + id),
        input: { body: body as never },
        mode: "replay",
        fixture: await loadFixture(`${fixtures}synthetic-${name}.json`),
    });

const estimate = async (id: string, body: Record<string, unknown>) =>
    (await estimateEndpoint(await testSealedUnit(P + id), {
        body: body as never,
    })).credits;

Deno.test("fiber: ids over the real v1 routes", async () => {
    const ids = Object.keys((await testBundle()).endpoints)
        .filter((id) => id.startsWith(P)).sort();
    assertEquals(
        ids,
        [
            "contact-details/lite",
            "email-to-person/single",
            "kitchen-sink/company",
            "kitchen-sink/person",
            "linkedin-live-fetch/company/single",
            "linkedin-live-fetch/profile/single",
            "nlp-search/run",
        ].map((path) => P + path),
    );
});

Deno.test("match person (synthetic): liveFetch doubles the rate, our balance is stripped", async () => {
    const body = {
        personName: { value: "Jane Doe" },
        companyDomain: { value: "acme.example" },
        numProfiles: 2,
        liveFetch: true,
    };
    const result = await run("kitchen-sink/person", body, "match-live");
    assertEquals(result.usage, {
        credits: { default: 8 },
        evidence: { person: 2, live_fetch: 2 },
    });
    assertEquals("chargeInfo" in (result.output as object), false);
    assertEquals(await estimate("kitchen-sink/person", body), { default: 8 });
    assertEquals(
        await estimate("kitchen-sink/person", {
            emailAddress: "jane@acme.example",
        }),
        { default: 2 },
    );
});

Deno.test("contact lite (synthetic): billed per kind found, work emails are the default", async () => {
    const input = { mode: "linkedin", linkedinIdentifier: "jane-doe" };
    const result = await run(
        "contact-details/lite",
        { input, enrichmentType: { getPhoneNumbers: true } },
        "contact",
    );
    assertEquals(result.usage, {
        credits: { default: 3 },
        evidence: { email: 1, phone: 1 },
    });
    assertEquals(await estimate("contact-details/lite", { input }), {
        default: 1,
    });
    assertEquals(
        await estimate("contact-details/lite", {
            input,
            enrichmentType: { getPersonalEmails: true, getPhoneNumbers: true },
        }),
        { default: 4 },
    );
});

Deno.test("reverse email and live profile (synthetic): an answer without a person is free", async () => {
    const rejected = await run(
        "email-to-person/single",
        { email: "info@acme.example" },
        "email-rejected",
    );
    assertEquals(rejected.httpStatus, 200);
    assertEquals(rejected.usage, { credits: {}, evidence: { RESULT: 0 } });

    const id = "linkedin-live-fetch/profile/single";
    const found = await run(id, { identifier: "jane-doe" }, "live-profile");
    assertEquals(found.usage?.credits, { default: 2 });
    const missing = await run(
        id,
        { identifier: "nobody" },
        "live-profile-missing",
    );
    assertEquals(missing.usage, { credits: {}, evidence: { RESULT: 0 } });
});

Deno.test("search (synthetic): the request reading is charged on the first page only", async () => {
    const result = await run(
        "nlp-search/run",
        { query: "fintech startups in New York", pageSize: 3 },
        "search",
    );
    assertEquals(result.usage, {
        credits: { default: 5 },
        evidence: { interpretation: 1, result: 3 },
    });
    assertEquals(
        await estimate("nlp-search/run", { pageToken: "page-2", pageSize: 3 }),
        { default: 3 },
    );
});

Deno.test("402 (synthetic): zero-billed, our top-up link is stripped", async () => {
    const result = await run(
        "kitchen-sink/company",
        { companyDomain: { value: "acme.example" } },
        "out-of-credits",
    );
    assertEquals(result.httpStatus, 402);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    assertEquals(result.output, {
        message: "Out of credits",
        raw: { message: "Out of credits" },
    });
});

Deno.test("inputs: a caller-sent apiKey is refused", async () => {
    await assertRejects(
        async () =>
            await runEndpoint({
                unit: await testSealedUnit(P + "email-to-person/single"),
                input: { body: { email: "jane@acme.example", apiKey: "x" } },
                mode: "replay",
            }),
        Error,
        "INVALID_INPUT",
    );
});

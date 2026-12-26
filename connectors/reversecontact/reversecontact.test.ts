import { assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import {
    estimateEndpoint,
    loadFixture,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";
import { taskLifecycle } from "./lifecycle.ts";

const fixtures = fromFileUrl(new URL("./fixtures/", import.meta.url));
const P = "reversecontact#v2/";
const URL_REF = { url: "https://www.linkedin.com/in/jane-doe" };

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

Deno.test("reversecontact: ids over the current v2 routes, none deprecated", async () => {
    const ids = Object.keys((await testBundle()).endpoints)
        .filter((id) => id.startsWith("reversecontact#")).sort();
    assertEquals(
        ids,
        [
            "contact/email",
            "contact/email/verify",
            "contact/phone",
            "enrich/companies",
            "enrich/persons",
            "fetch/companies",
            "fetch/companies/check",
            "fetch/companies/live",
            "fetch/persons",
            "fetch/persons/check",
            "fetch/persons/live",
            "search/companies",
            "search/companies/available-fields",
            "search/companies/count",
            "search/companies/prompt",
            "search/people",
            "search/people/auto-completion-fields",
            "search/people/available-fields",
            "search/people/count",
            "search/people/lookalike",
            "search/people/prompt",
        ].map((path) => P + path),
    );
});

Deno.test("enrich person (synthetic): the vendor's draw settles, our quotas are stripped", async () => {
    const result = await run(
        "enrich/persons",
        { email: "jane@acme.example" },
        "enrich-person",
    );
    assertEquals(result.usage, {
        credits: { default: 5 },
        evidence: { RESULT: 1 },
    });
    assertEquals("quotas" in (result.output as object), false);
});

Deno.test("fetch person (synthetic): a read inside our daily allowance bills the list rate", async () => {
    const result = await run("fetch/persons", URL_REF, "cached-allowance");
    assertEquals(result.usage, {
        credits: { default: 1 },
        evidence: { RESULT: 1 },
    });
});

Deno.test("count people (synthetic): free, even when a Free plan key is charged", async () => {
    const result = await run(
        "search/people/count",
        { currentFunction: "Sales", location: { countryCode: ["FR", "DE"] } },
        "count",
    );
    assertEquals(result.usage, { credits: {}, evidence: {} });
    assertEquals(
        (result.output as { data: { count: number } }).data.count,
        1284,
    );
});

Deno.test("search (synthetic): one credit per result, perPage caps the estimate", async () => {
    const result = await run(
        "search/people",
        { currentSeniority: ["Director", "VP"], perPage: 25 },
        "search",
    );
    assertEquals(result.usage, {
        credits: { default: 2 },
        evidence: { RESULT: 2 },
    });
    assertEquals(await estimate("search/people", { perPage: 25 }), {
        default: 25,
    });
    assertEquals(
        await estimate("search/people/prompt", { prompt: "CTOs", perPage: 10 }),
        { default: 11 },
    );
});

Deno.test("prompt search (synthetic): an empty page still costs the search", async () => {
    const result = await run(
        "search/people/prompt",
        { prompt: "sales leaders on the moon", perPage: 10 },
        "prompt-empty",
    );
    assertEquals(result.usage?.credits, { default: 1 });
    assertEquals(result.usage?.evidence, { search: 1, result: 0 });
});

Deno.test("find email (synthetic): polls through a gateway error, bills both kinds found", async () => {
    const result = await run(
        "contact/email",
        {
            fullName: "Jane Doe",
            companyDomain: "acme.example",
            emailType: "any",
        },
        "email-both",
    );
    assertEquals(result.httpStatus, 200);
    assertEquals(result.usage, {
        credits: { default: 40 },
        evidence: { professional: 1, personal: 1 },
    });
    const output = result.output as { data: Record<string, unknown> };
    assertEquals((output.data.result as unknown[]).length, 2);
    assertEquals("creditsConsumed" in output.data, false);
    assertEquals("quotas" in output, false);
});

Deno.test("find email: the estimate covers the dearest outcome of the kind asked for", async () => {
    const at = (emailType?: string) =>
        estimate("contact/email", {
            ...URL_REF,
            ...(emailType ? { emailType } : {}),
        });
    assertEquals(await at(), { default: 10 });
    assertEquals(await at("professional"), { default: 10 });
    assertEquals(await at("personal"), { default: 30 });
    assertEquals(await at("any"), { default: 40 });
});

Deno.test("find email (synthetic): a refunded miss is a 404 at zero cost", async () => {
    const result = await run("contact/email", URL_REF, "email-not-found");
    assertEquals(result.httpStatus, 404);
    assertEquals(result.providerHttpStatus, 200);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    const output = result.output as Record<string, unknown>;
    assertEquals(output.error_code, "email-not-found");
    assertEquals("quotas" in (output.raw as object), false);
});

Deno.test("live person (synthetic): billed when read, and when the profile does not exist", async () => {
    const found = await run("fetch/persons/live", URL_REF, "live-person");
    assertEquals(found.usage?.credits, { default: 3 });

    const missing = await run(
        "fetch/persons/live",
        URL_REF,
        "live-person-not-found",
    );
    assertEquals(missing.httpStatus, 200);
    assertEquals(missing.usage?.credits, { default: 3 });
    assertEquals(
        (missing.output as { data: { errorCode: string } }).data.errorCode,
        "person-not-found",
    );

    const failed = await run("fetch/persons/live", URL_REF, "live-failed");
    assertEquals(failed.httpStatus, 502);
    assertEquals(failed.usage, { credits: {}, evidence: {} });
});

Deno.test("find phone (synthetic): a refused submit is relayed, nothing is polled", async () => {
    const result = await run("contact/phone", URL_REF, "insufficient-credits");
    assertEquals(result.httpStatus, 402);
    assertEquals(result.usage, { credits: {}, evidence: {} });
    assertEquals(
        (result.output as { error_code: string }).error_code,
        "INSUFFICIENT_CREDITS",
    );
});

Deno.test("submit: a contact lookup carries the run's Idempotency-Key, a live read does not", async () => {
    const submit = async (path: string) => {
        let sent: unknown;
        await taskLifecycle.start({
            data: {
                input: {},
                request: { method: "POST", url: "https://api.test" + path },
                run: { runId: "run-1" },
            },
            utils: {
                json: { optionalGet: () => "task-1" },
                request: (overrides: unknown) => {
                    sent = overrides;
                    return Promise.resolve({
                        status: 200,
                        headers: {},
                        body: {},
                    });
                },
            },
        } as never);
        return sent;
    };
    assertEquals(await submit("/v2/contact/phone"), {
        headers: { "Idempotency-Key": "run-1" },
    });
    assertEquals(await submit("/v2/fetch/persons/live"), {});
});

Deno.test("inputs: an ambiguous or empty identity is refused before the wire", async () => {
    const refused = async (id: string, body: Record<string, unknown>) =>
        await assertRejects(
            async () =>
                await runEndpoint({
                    unit: await testSealedUnit(P + id),
                    input: { body: body as never },
                    mode: "replay",
                }),
            Error,
            "INVALID_INPUT",
        );
    await refused("enrich/persons", {});
    await refused("contact/email", { fullName: "Jane Doe" });
    await refused("search/people/lookalike", {
        ...URL_REF,
        id: "prs_1",
        perPage: 5,
    });
    await refused("search/people", { currentFunction: "Sales" });
});

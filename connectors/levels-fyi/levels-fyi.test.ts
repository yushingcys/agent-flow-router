import { assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import {
    loadFixture,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";
import type { RunInput } from "@shared/core";

const fixtures = fromFileUrl(new URL("./fixtures/", import.meta.url));
const P = "levels-fyi#";
const pathParams = { jobFamilySlug: "software-engineer" };

const run = async (id: string, input: RunInput, name: string) =>
    await runEndpoint({
        unit: await testSealedUnit(P + id),
        input,
        mode: "replay",
        fixture: await loadFixture(`${fixtures}synthetic-${name}.json`),
    });

Deno.test("levels-fyi: ids over the Compensation API routes", async () => {
    const urls = Object.values((await testBundle()).endpoints)
        .filter((d) => d.provider === "levels-fyi")
        .map((d) => `${d.id} ${d.request.url}`).sort();
    assertEquals(
        urls,
        [
            "benchmark/{jobFamilySlug}",
            "benchmark/{jobFamilySlug}/by-level",
            "benchmark/{jobFamilySlug}/data",
            "benchmark/{jobFamilySlug}/top-companies",
            "competitive-intel/companies/{companySlug}/dossier",
            "lookup/companies",
            "lookup/companies/{companyNameOrSlug}",
            "lookup/job-families",
            "lookup/locations",
        ].map((path) => `${P}${path} https://api.levels.fyi/v1/api/${path}`)
            .sort(),
    );
});

Deno.test("benchmark and top companies (synthetic): list filters repeat, one request each", async () => {
    const benchmark = await run(
        "benchmark/{jobFamilySlug}",
        {
            pathParams,
            body: {
                locationSlugs: ["united-states"],
                salaryType: "total_compensation",
                timeRange: "0-12",
                companyValuations: [[10, 50]],
            },
        },
        "benchmark",
    );
    assertEquals(benchmark.usage, {
        credits: { default: 1 },
        evidence: { CALL: 1 },
    });
    const top = await run(
        "benchmark/{jobFamilySlug}/top-companies",
        {
            pathParams,
            queryParams: {
                locationSlugs: ["united-states", "canada"],
                salaryType: "total_compensation",
                timeRange: "0-12",
                limit: 1,
            },
        },
        "top-companies",
    );
    assertEquals(top.httpStatus, 200);
});

Deno.test("403 (synthetic): a key without the product is zero-billed", async () => {
    const result = await run(
        "competitive-intel/companies/{companySlug}/dossier",
        { pathParams: { companySlug: "google" } },
        "forbidden",
    );
    assertEquals(result.httpStatus, 403);
    assertEquals(result.usage, { credits: {}, evidence: {} });
});

Deno.test("inputs: a benchmark needs a location, a figure and a time range", async () => {
    const unit = await testSealedUnit(P + "benchmark/{jobFamilySlug}");
    await assertRejects(
        () =>
            runEndpoint({
                unit,
                input: { pathParams, body: { salaryType: "base_salary" } },
                mode: "replay",
            }),
        Error,
        "INVALID_INPUT",
    );
});

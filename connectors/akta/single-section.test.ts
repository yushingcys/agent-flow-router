import { assert, assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import type { Json } from "@shared/core";
import {
    liveSkip,
    loadFixture,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";

const HERE = fromFileUrl(new URL("./endpoints/", import.meta.url));

/**
 * The single-section enrichment routes that share one shape: a company in
 * the path, `{data: {uuid, <section>}, credits_consumed}` back, a flat draw.
 * Credits are the "Individual Company Endpoints" table of
 * https://agent-docs.akta.pro/getting-started/pricing (read 2026-12-25),
 * written as literals so an edited `consumes.amount` fails here.
 */
const SECTIONS: Record<string, { folder: string; credits: number }> = {
    firmographic: { folder: "company-firmographic", credits: 2 },
    funding_detail: { folder: "company-funding-detail", credits: 3 },
    location: { folder: "company-location", credits: 0.5 },
    management_profile: { folder: "company-management-profile", credits: 1 },
    mna_and_investment: { folder: "company-mna-and-investment", credits: 5 },
    product_offering: { folder: "company-product-offering", credits: 2 },
    technology: { folder: "company-technology", credits: 2 },
};

const idOf = (section: string) =>
    `akta#v1/company/enrichment/${section}/{company}`;
const happy = (folder: string) =>
    loadFixture(`${HERE}${folder}/fixtures/synthetic-happy.json`);

Deno.test("akta single sections happy (synthetic): published flat draw, receipt absorbed", async () => {
    const bundle = await testBundle();
    for (const [section, { folder, credits }] of Object.entries(SECTIONS)) {
        const id = idOf(section);
        assertEquals(
            bundle.endpoints[id].request.url,
            `https://api.akta.pro/api/v1/company/enrichment/${section}/{company}`,
        );
        const result = await runEndpoint({
            unit: await testSealedUnit(id),
            input: { pathParams: { company: "canva.com" } },
            mode: "replay",
            fixture: await happy(folder),
        });
        assertEquals(result.httpStatus, 200, id);
        // no `mismatch` key: the pinned rate and the vendor's claim agree
        assertEquals(result.usage, {
            credits: { default: credits },
            evidence: { CALL: 1 },
        }, id);
        const output = result.output as Record<string, Json>;
        assertEquals("credits_consumed" in output, false, id);
        assert(section in (output.data as Record<string, Json>), id);
    }
});

Deno.test("akta single sections: a plan-gated 403 is data, and bills nothing", async () => {
    for (const section of ["funding_detail", "mna_and_investment"]) {
        const fixture = await happy(SECTIONS[section].folder);
        fixture.calls[0].res = { status: 403, body: { detail: "Forbidden" } };
        const result = await runEndpoint({
            unit: await testSealedUnit(idOf(section)),
            input: { pathParams: { company: "canva.com" } },
            mode: "replay",
            fixture,
        });
        assertEquals(result.httpStatus, 403, section);
        assertEquals(result.isProviderError, true, section);
        assertEquals(result.usage, { credits: {}, evidence: {} }, section);
    }
});

Deno.test("akta single sections: the company is required, unknown keys are refused", async () => {
    for (const [section, { folder }] of Object.entries(SECTIONS)) {
        const unit = await testSealedUnit(idOf(section));
        const fixture = await happy(folder);
        for (
            const pathParams of [
                {},
                { company: "" },
                { company: "canva.com", sections: "all" },
            ] as Record<string, string>[]
        ) {
            await assertRejects(
                () =>
                    runEndpoint({
                        unit,
                        input: { pathParams },
                        mode: "replay",
                        fixture,
                    }),
                Error,
                "INVALID_INPUT",
                `${section} ${JSON.stringify(pathParams)}`,
            );
        }
    }
});

Deno.test({
    name: "akta single sections live (gated on AKTA_API_KEY)",
    ignore: liveSkip("akta"),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit(idOf("location")),
            input: { pathParams: { company: "canva.com" } },
            mode: "live",
        });
        assertEquals(
            result.isProviderError,
            false,
            JSON.stringify(result.output),
        );
        assertEquals(result.usage.credits, { default: 0.5 });
    },
});

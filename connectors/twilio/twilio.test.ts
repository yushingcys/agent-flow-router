import { assertAlmostEquals, assertEquals, assertRejects } from "@std/assert";
import { fromFileUrl } from "@std/path";
import {
    estimateEndpoint,
    liveSkip,
    loadFixture,
    runEndpoint,
    testSealedUnit,
} from "@shared/testing";
import { applyAuth } from "../../engine/auth.ts";

const fixtures = fromFileUrl(new URL("./fixtures/", import.meta.url));
const fixture = (name: string) => loadFixture(`${fixtures}${name}.json`);
const ID = "twilio#phone-numbers/{phoneNumber}";
const US = { phoneNumber: "+14159929960" };

Deno.test("twilio lookup: each package that ran is charged, found or not", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit(ID),
        input: {
            pathParams: US,
            queryParams: { Fields: ["line_type_intelligence", "caller_name"] },
        },
        mode: "replay",
        fixture: await fixture("synthetic-lookup-packages"),
    });
    assertEquals(result.httpStatus, 200);
    assertAlmostEquals(result.usage.credits.default, 0.018, 1e-9);
    const output = result.output as Record<string, unknown>;
    assertEquals(output.url, undefined);
    assertEquals("sim_swap" in output, false);
    assertEquals(output.valid, true);
});

Deno.test("twilio lookup: validity alone is free, and so is a caller name abroad", async () => {
    const unit = await testSealedUnit(ID);
    const basic = await runEndpoint({
        unit,
        input: { pathParams: US },
        mode: "replay",
        fixture: await fixture("synthetic-lookup-basic"),
    });
    assertEquals(basic.usage.credits, {});
    const abroad = await runEndpoint({
        unit,
        input: {
            pathParams: { phoneNumber: "+447772000001" },
            queryParams: { Fields: ["caller_name"] },
        },
        mode: "replay",
        fixture: await fixture("synthetic-lookup-abroad"),
    });
    assertEquals(abroad.usage.credits, {});
});

Deno.test("twilio lookup: estimate prices the requested packages; unpriced ones are refused", async () => {
    const unit = await testSealedUnit(ID);
    const estimate = await estimateEndpoint(unit, {
        pathParams: US,
        queryParams: {
            Fields: ["line_type_intelligence", "caller_name", "line_status"],
        },
    });
    assertAlmostEquals(estimate.credits.default, 0.025, 1e-9);
    await assertRejects(
        () =>
            runEndpoint({
                unit,
                input: {
                    pathParams: US,
                    queryParams: { Fields: ["sim_swap"] },
                },
                mode: "replay",
            }),
        Error,
        "INVALID_INPUT",
    );
});

Deno.test("twilio lookup: a 401 lifts Twilio's message and is free", async () => {
    const result = await runEndpoint({
        unit: await testSealedUnit(ID),
        input: { pathParams: US },
        mode: "replay",
        fixture: await fixture("synthetic-unauthorized"),
    });
    assertEquals(result.isProviderError, true);
    assertEquals(result.usage.credits, {});
    assertEquals(
        (result.output as { message: string }).message,
        "Authenticate",
    );
});

Deno.test("twilio auth: HTTP Basic over the key SID and secret", async () => {
    const unit = await testSealedUnit(ID);
    const ref = unit.doc.auth.inject;
    for (const secret of ["s", "se", "sec"]) {
        const authed = await applyAuth({
            method: "GET",
            url: unit.doc.request.url,
            headers: {},
            query: {},
            provider: "twilio",
            timeouts: { requestMs: 1 },
            auth: {
                inject: { ref, entry: unit.fns[ref.$fn.key] },
                credentials: unit.doc.auth.credentials,
            },
        }, { apiKeySid: "SK0123", apiKeySecret: secret });
        assertEquals(
            authed.headers.Authorization,
            "Basic " + btoa("SK0123:" + secret),
        );
    }
});

Deno.test({
    name: "twilio lookup live (gated on TWILIO_CREDENTIALS_API_KEY_SID)",
    ignore: liveSkip("twilio", ["apiKeySid", "apiKeySecret"]),
    fn: async () => {
        const result = await runEndpoint({
            unit: await testSealedUnit(ID),
            input: { pathParams: { phoneNumber: "+14155552671" } },
            mode: "live",
        });
        assertEquals(result.isProviderError, false);
        assertEquals(result.usage.credits, {});
    },
});

import { assert, assertEquals } from "@std/assert";
import { fromFileUrl } from "@std/path";
import type { Json, RunInput } from "@shared/core";
import {
    loadFixture,
    runEndpoint,
    testBundle,
    testSealedUnit,
} from "@shared/testing";

const FIXTURES = fromFileUrl(new URL("./fixtures/", import.meta.url));
const A = "USC_T42_C21_S1983";
const CA = "STATE_CA_Cciv_D3_P4_T5_C2_S1950.7";
const CASE = "USCASE_1C4EE9310C9D69E89F2E";
const OPINION = "USOP_E4BDE4235B8044C01030";
const DOCKET = "USDKT_B265930582E0349C601B";
const JUDGE = "USJDG_A0030F562815D4D21F18";

/**
 * Vaquill's PUBLISHED draw per endpoint, from
 * https://api.vaquill.ai/api/v1/api-credits/pricing (statutes read
 * 2026-09-17, case law 2026-12-25), as each endpoint's fixture settles it.
 * The case-law fixtures are synthetic, validated against the vendor OpenAPI.
 *
 * Every row here agrees with the vendor's own `creditsConsumed` claim, so no
 * `mismatch` key appears and deep-equality against the strict `zUsage`
 * proves it. That agreement is the point of the table: it is the only thing
 * that catches our pinned rates drifting from the live card. Written as
 * LITERALS on purpose: deriving them from each doc's own model would make
 * the test a tautology. A new endpoint states its row here.
 */
const RATE: Record<
    string,
    { fixture: string; input: RunInput; usage: Record<string, unknown> }
> = {
    "vaquill#us/statutes/search": {
        fixture: "search-ok",
        input: {
            body: {
                query: "insider trading penalties",
                limit: 2,
                fields: [
                    "actId",
                    "citation",
                    "title",
                    "excerpt",
                    "corpusType",
                    "state",
                    "goodLawStatus",
                ],
            },
        },
        usage: { credits: { default: 4 }, evidence: { call: 1 } },
    },
    "vaquill#us/statutes/sections": {
        fixture: "sections-partial-ok",
        input: { body: { actIds: [A, "USC_T99_C99_S9999"] } },
        usage: { credits: { default: 2 }, evidence: { section: 1 } },
    },
    "vaquill#us/statutes/resolve": {
        fixture: "resolve-ok",
        input: { body: { citations: ["42 U.S.C. 1983"] } },
        usage: { credits: { default: 2 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/statutes/count": {
        fixture: "count-ok",
        input: { body: { corpusType: "USC", titleNumber: 42 } },
        usage: { credits: { default: 1 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/statutes/divisions": {
        fixture: "divisions-ok",
        input: {
            queryParams: {
                corpusType: "USC",
                titleNumber: 42,
                chapter: "21",
            },
        },
        usage: { credits: { default: 1 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/statutes/coverage": {
        fixture: "coverage-ok",
        input: {},
        usage: { credits: {}, evidence: {} },
    },
    "vaquill#us/statutes/section/{act_id}": {
        fixture: "section-ok",
        input: { pathParams: { act_id: A } },
        usage: { credits: { default: 2 }, evidence: { CALL: 1 } },
    },
    "vaquill#us/statutes/section/{act_id}/body": {
        fixture: "body-ok",
        input: { pathParams: { act_id: A }, queryParams: { format: "plain" } },
        usage: { credits: { default: 6 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/statutes/section/{act_id}/related": {
        fixture: "related-ok",
        input: { pathParams: { act_id: A }, queryParams: { limit: 1 } },
        usage: { credits: { default: 2 }, evidence: { CALL: 1 } },
    },
    "vaquill#us/statutes/section/{act_id}/changes": {
        fixture: "changes-ok",
        input: {
            pathParams: { act_id: "USC_T26_C1_S1" },
            queryParams: { limit: 3 },
        },
        usage: { credits: { default: 1 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/statutes/section/{act_id}/cited-by": {
        fixture: "cited-by-ok",
        input: { pathParams: { act_id: A }, queryParams: { limit: 2 } },
        usage: { credits: { default: 2 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/statutes/section/{act_id}/definitions": {
        fixture: "definitions-ok",
        input: { pathParams: { act_id: A } },
        usage: { credits: { default: 4 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/statutes/section/{act_id}/cross-state": {
        fixture: "cross-state-ok",
        input: { pathParams: { act_id: CA }, queryParams: { limit: 3 } },
        usage: { credits: { default: 6 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/cases/search": {
        fixture: "synthetic-cases-search-ok",
        input: {
            body: {
                query: '"qualified immunity" excessive force',
                courtIds: ["US_FED_SCOTUS"],
                limit: 1,
            },
        },
        usage: { credits: { default: 2 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/cases/list": {
        fixture: "synthetic-cases-list-ok",
        input: {
            queryParams: { courtId: ["US_FED_SCOTUS", "US_FED_CA9"], limit: 1 },
        },
        usage: { credits: { default: 1 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/cases/batch": {
        fixture: "synthetic-cases-batch-ok",
        input: { body: { caseIds: [CASE, "USCASE_0123456789ABCDEF0123"] } },
        usage: { credits: { default: 1 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/cases/resolve": {
        fixture: "synthetic-cases-resolve-ok",
        input: { body: { citations: ["410 U.S. 113"] } },
        usage: { credits: { default: 1 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/cases/changes": {
        fixture: "synthetic-cases-changes-ok",
        input: { queryParams: { since: "2026-11-01T00:00:00Z", limit: 1 } },
        usage: { credits: { default: 1 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/cases/{case_id}": {
        fixture: "synthetic-case-ok",
        input: { pathParams: { case_id: CASE } },
        usage: { credits: { default: 1 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/cases/{case_id}/citations": {
        fixture: "synthetic-case-citations-ok",
        input: {
            pathParams: { case_id: CASE },
            queryParams: { direction: "cited_by", limit: 1 },
        },
        usage: { credits: { default: 1 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/cases/{case_id}/parentheticals": {
        fixture: "synthetic-case-parentheticals-ok",
        input: { pathParams: { case_id: CASE }, queryParams: { limit: 1 } },
        usage: { credits: { default: 1 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/cases/{case_id}/statutes": {
        fixture: "synthetic-case-statutes-ok",
        input: {
            pathParams: { case_id: CASE },
            queryParams: { resolvedOnly: true, limit: 1 },
        },
        usage: { credits: { default: 1 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/opinions/{opinion_id}": {
        fixture: "synthetic-opinion-ok",
        input: {
            pathParams: { opinion_id: OPINION },
            queryParams: { format: "text" },
        },
        usage: { credits: { default: 2 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/opinions/batch": {
        fixture: "synthetic-opinions-batch-ok",
        input: {
            body: {
                opinionIds: [OPINION, "USOP_0123456789ABCDEF0123"],
                format: "text",
            },
        },
        usage: { credits: { default: 2 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/opinions/{opinion_id}/citations": {
        fixture: "synthetic-opinion-citations-ok",
        input: {
            pathParams: { opinion_id: OPINION },
            queryParams: { direction: "cites", limit: 1 },
        },
        usage: { credits: { default: 1 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/dockets/list": {
        fixture: "synthetic-dockets-list-ok",
        input: {
            queryParams: {
                courtId: "US_FED_SCOTUS",
                terminated: false,
                limit: 1,
            },
        },
        usage: { credits: { default: 2 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/dockets/{docket_id}": {
        fixture: "synthetic-docket-ok",
        input: { pathParams: { docket_id: DOCKET } },
        usage: { credits: { default: 1 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/judges": {
        fixture: "synthetic-judges-list-ok",
        input: { queryParams: { name: "Sample", limit: 1 } },
        usage: { credits: { default: 1 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/judges/{judge_id}": {
        fixture: "synthetic-judge-ok",
        input: { pathParams: { judge_id: JUDGE } },
        usage: { credits: { default: 1 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/judges/{judge_id}/disclosures": {
        fixture: "synthetic-judge-disclosures-ok",
        input: { pathParams: { judge_id: JUDGE }, queryParams: { limit: 1 } },
        usage: { credits: { default: 1 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/courts": {
        fixture: "synthetic-courts-list-ok",
        input: {
            queryParams: { level: "supreme", system: "federal", limit: 1 },
        },
        usage: { credits: {}, evidence: {} },
    },
    "vaquill#us/courts/{court_id}": {
        fixture: "synthetic-court-ok",
        input: {
            pathParams: { court_id: "US_FED_SCOTUS" },
            queryParams: { include: "coverage" },
        },
        usage: { credits: {}, evidence: {} },
    },
    "vaquill#us/oral-arguments/list": {
        fixture: "synthetic-oral-arguments-list-ok",
        input: { queryParams: { docketId: DOCKET, limit: 1 } },
        usage: { credits: { default: 1 }, evidence: { RESULT: 1 } },
    },
    "vaquill#us/oral-arguments/{argument_id}": {
        fixture: "synthetic-oral-argument-ok",
        input: { pathParams: { argument_id: "USARG_103B70374185E9FF1E1C" } },
        usage: { credits: { default: 1 }, evidence: { RESULT: 1 } },
    },
};

/**
 * The five statute endpoints Vaquill REFUNDS when the answer comes back empty,
 * each with the fixture that recorded the refund. This is the reason those
 * five are metered rather than flat: a flat model folds to its list price,
 * a zero claim prunes to an empty claim, an empty claim falls back to the
 * fold, and the caller is billed for a call the vendor did not charge for.
 */
const REFUNDED: Record<string, { fixture: string; input: RunInput }> = {
    "vaquill#us/statutes/count": {
        fixture: "count-empty-ok",
        input: { body: { corpusType: "USC", titleNumber: 99 } },
    },
    "vaquill#us/statutes/divisions": {
        fixture: "divisions-empty-ok",
        input: { queryParams: { corpusType: "USC", titleNumber: 99 } },
    },
    "vaquill#us/statutes/section/{act_id}/cited-by": {
        fixture: "cited-by-empty-ok",
        input: { pathParams: { act_id: CA } },
    },
    "vaquill#us/statutes/section/{act_id}/definitions": {
        fixture: "definitions-empty-ok",
        input: { pathParams: { act_id: CA } },
    },
    "vaquill#us/statutes/section/{act_id}/cross-state": {
        fixture: "cross-state-empty-ok",
        input: { pathParams: { act_id: A }, queryParams: { limit: 3 } },
    },
};

/**
 * The four answers the vendor CHARGES for and the caller does not pay for:
 * the broker absorbs them. Each endpoint's own `consolidate` declines the
 * vendor's claim in that case, so the derived fold settles at what the
 * caller owes and no `mismatch` rides out (there is no claim to disagree
 * with). The fixture's receipt is what the vendor took; `usage` is the bill.
 */
const ABSORBED: Record<
    string,
    { fixture: string; input: RunInput; usage: Record<string, unknown> }
> = {
    "vaquill#us/statutes/search": {
        fixture: "search-empty-ok",
        input: {
            body: {
                query: "zzqxv plorfgh wuxtrel",
                matchType: "phrase",
                corpusType: "CONSTITUTION",
                limit: 1,
            },
        },
        usage: { credits: {}, evidence: { call: 0 } },
    },
    "vaquill#us/statutes/section/{act_id}/body": {
        fixture: "body-unavailable-ok",
        input: {
            pathParams: { act_id: "USC_T28_C85_S1343" },
            queryParams: { asOf: "1901-01-01" },
        },
        usage: { credits: {}, evidence: { RESULT: 0 } },
    },
    "vaquill#us/statutes/section/{act_id}/changes": {
        fixture: "changes-empty-ok",
        input: { pathParams: { act_id: A }, queryParams: { limit: 3 } },
        usage: { credits: {}, evidence: { RESULT: 0 } },
    },
    "vaquill#us/statutes/resolve": {
        fixture: "resolve-partial-ok",
        input: { body: { citations: ["42 U.S.C. 1983", "99 Z.Z.C. 12345"] } },
        usage: { credits: { default: 2 }, evidence: { RESULT: 1 } },
    },
};

const vaquillIds = async (): Promise<string[]> => {
    const bundle = await testBundle();
    return Object.keys(bundle.endpoints)
        .filter((id) => id.startsWith("vaquill#"))
        .sort();
};

Deno.test("vaquill: the literal rate table covers exactly the compiled endpoints", async () => {
    const ids = await vaquillIds();
    assertEquals(ids.length, 34);
    assertEquals(ids, Object.keys(RATE).sort());
});

Deno.test("vaquill: every endpoint settles its published draw, and the receipt leaves the payload", async () => {
    for (const [id, { fixture, input, usage }] of Object.entries(RATE)) {
        const unit = await testSealedUnit(id);
        const result = await runEndpoint({
            unit,
            input,
            mode: "replay",
            fixture: await loadFixture(`${FIXTURES}${fixture}.json`),
        });
        assertEquals(result.httpStatus, 200, id);
        assertEquals(result.isProviderError, false, id);
        // deep-equal on the WHOLE usage: an absent `mismatch` key is the
        // assertion that our pinned rate and the vendor's own claim agree
        assertEquals(result.usage, usage, id);
        assertEquals(
            "creditsConsumed" in (result.output as Record<string, Json>),
            false,
            id,
        );
        // `pluck` is EXACT, so a receipt nested under `meta` survives it.
        // Coverage is the one endpoint that reports there, and it reports 0
        // because it is free. Asserting only the root would let a metered
        // endpoint hide a live receipt one level down.
        const meta = (result.output as Record<string, Json>).meta;
        if (meta !== undefined && meta !== null && typeof meta === "object") {
            const nested = (meta as Record<string, Json>).creditsConsumed;
            assertEquals(nested ?? 0, 0, `${id} carries a nested receipt`);
        }
    }
});

Deno.test("vaquill: a refunded miss settles at nothing, not at the list price", async () => {
    for (const [id, { fixture, input }] of Object.entries(REFUNDED)) {
        const unit = await testSealedUnit(id);
        const loaded = await loadFixture(`${FIXTURES}${fixture}.json`);
        // the fixture really did record a zero charge, not an absent one
        assertEquals(
            (loaded.calls[0].res.body as Record<string, Json>).creditsConsumed,
            0,
            fixture,
        );
        const result = await runEndpoint({
            unit,
            input,
            mode: "replay",
            fixture: loaded,
        });
        assertEquals(result.httpStatus, 200, id);
        assertEquals(result.isProviderError, false, id);
        assertEquals(result.usage, {
            credits: {},
            evidence: { RESULT: 0 },
        }, id);
    }
});

Deno.test("vaquill: an answer the vendor charges for and the caller does not pay for is absorbed", async () => {
    for (const [id, { fixture, input, usage }] of Object.entries(ABSORBED)) {
        const unit = await testSealedUnit(id);
        const loaded = await loadFixture(`${FIXTURES}${fixture}.json`);
        // the fixture really did record a charge: this is not a refund
        const charged = (loaded.calls[0].res.body as Record<string, Json>)
            .creditsConsumed;
        assert(
            typeof charged === "number" && charged > 0,
            `${fixture} must record a vendor charge`,
        );
        const result = await runEndpoint({
            unit,
            input,
            mode: "replay",
            fixture: loaded,
        });
        assertEquals(result.httpStatus, 200, id);
        assertEquals(result.isProviderError, false, id);
        // the bill is BELOW the vendor's charge, and it is a clean fold:
        // no `mismatch` key, because the claim was declined, not disputed
        assertEquals(result.usage, usage, id);
        assert(
            (result.usage.credits.default ?? 0) < charged,
            `${id} must bill below the vendor's ${charged}`,
        );
        assertEquals(
            "creditsConsumed" in (result.output as Record<string, Json>),
            false,
            id,
        );
    }
});

Deno.test("vaquill: an unmetered response falls back to the derived fold", async () => {
    const id = "vaquill#us/statutes/section/{act_id}/body";
    const unit = await testSealedUnit(id);
    const fixture = await loadFixture(`${FIXTURES}body-ok.json`);
    delete (fixture.calls[0].res.body as Record<string, Json>).creditsConsumed;
    const result = await runEndpoint({
        unit,
        input: RATE[id].input,
        mode: "replay",
        fixture,
    });
    // no claim at all is not the same as a zero claim: the model's 6 for
    // the text served is the bill (design D27)
    assertEquals(result.usage, {
        credits: { default: 6 },
        evidence: { RESULT: 1 },
    });
});

/** The endpoints that override the provider's `consolidate`, because the
 *  vendor charges an answer the caller does not pay for: four on the
 *  statutes (see ABSORBED), every paged list and the citation resolver on
 *  case law (see case-law.test.ts). */
const OWN_CONSOLIDATE = [
    "vaquill#us/cases/changes",
    "vaquill#us/cases/list",
    "vaquill#us/cases/resolve",
    "vaquill#us/cases/search",
    "vaquill#us/cases/{case_id}/citations",
    "vaquill#us/cases/{case_id}/parentheticals",
    "vaquill#us/cases/{case_id}/statutes",
    "vaquill#us/dockets/list",
    "vaquill#us/judges",
    "vaquill#us/judges/{judge_id}/disclosures",
    "vaquill#us/opinions/{opinion_id}/citations",
    "vaquill#us/oral-arguments/list",
    "vaquill#us/statutes/resolve",
    "vaquill#us/statutes/search",
    "vaquill#us/statutes/section/{act_id}/body",
    "vaquill#us/statutes/section/{act_id}/changes",
];

Deno.test("vaquill: usage fn provenance: one auth, the provider consolidate or a declared override, evidence on every metered doc", async () => {
    const bundle = await testBundle();
    const ids = await vaquillIds();
    const provider = bundle.endpoints["vaquill#us/statutes/coverage"];
    for (const id of ids) {
        const doc = bundle.endpoints[id];
        assertEquals(doc.auth.inject.$fn.key, provider.auth.inject.$fn.key, id);
        // the `creditsConsumed` receipt is a PROVIDER-wide fact: endpoints
        // share the provider's consolidate key, and the ones that absorb a
        // vendor charge carry another, which is not the provider's
        assertEquals(
            doc.usage.consolidate?.$fn.key ===
                provider.usage.consolidate?.$fn.key,
            !OWN_CONSOLIDATE.includes(id),
            id,
        );
        // the validated input IS the wire request on every endpoint
        assertEquals(doc.input.toRequest, undefined, id);
        assertEquals(doc.output.fromResponse, undefined, id);
    }
    // the metered docs own their evidence; the flat and free ones are
    // compiler-synthesized
    const flat = [
        "vaquill#us/courts",
        "vaquill#us/courts/{court_id}",
        "vaquill#us/statutes/coverage",
        "vaquill#us/statutes/section/{act_id}",
        "vaquill#us/statutes/section/{act_id}/related",
    ];
    const own = ids.filter((id) =>
        bundle.fnTable[bundle.endpoints[id].usage.evidence.$fn.key]
            .provenance !== "core#usage.synthesizedEmpty"
    );
    assertEquals(own.sort(), ids.filter((id) => !flat.includes(id)));
});

Deno.test("vaquill: every endpoint stays on the documented base url", async () => {
    const bundle = await testBundle();
    for (const id of await vaquillIds()) {
        const url = bundle.endpoints[id].request.url;
        assert(
            url.startsWith("https://api.vaquill.ai/api/v1/us/"),
            `${id} left the documented US surface: ${url}`,
        );
    }
});
